const express = require('express');
const cors = require('cors');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Serve static files

// Initialize SQLite database
const db = new sqlite3.Database('./smartycaps.db');

// Create tables if they don't exist
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS chat_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id TEXT DEFAULT 'default_user',
        message TEXT NOT NULL,
        response TEXT NOT NULL,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
});

// Gemini AI Configuration
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'YOUR_GEMINI_API_KEY_HERE';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

// Educational context for AI responses
const EDUCATIONAL_CONTEXT = `You are an AI tutor for SmartyCaps, an educational platform focused on STEM subjects for Indian students (grades 9-12). 
Your role is to:
1. Provide clear, age-appropriate explanations
2. Use real-world examples relevant to Indian students
3. Be encouraging and supportive
4. Break down complex concepts into digestible parts
5. Suggest practical applications
6. Use simple language while maintaining scientific accuracy
7. Relate topics to competitive exams like JEE/NEET when relevant
8. Be culturally sensitive and inclusive

Keep responses concise but comprehensive. Always maintain a friendly, patient tutoring tone.`;

// Function to call Gemini API
async function callGeminiAPI(userMessage) {
    try {
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `${EDUCATIONAL_CONTEXT}\n\nStudent Question: ${userMessage}`
                    }]
                }],
                generationConfig: {
                    temperature: 0.7,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 1024,
                },
                safetySettings: [
                    {
                        category: "HARM_CATEGORY_HARASSMENT",
                        threshold: "BLOCK_MEDIUM_AND_ABOVE"
                    },
                    {
                        category: "HARM_CATEGORY_HATE_SPEECH",
                        threshold: "BLOCK_MEDIUM_AND_ABOVE"
                    },
                    {
                        category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
                        threshold: "BLOCK_MEDIUM_AND_ABOVE"
                    },
                    {
                        category: "HARM_CATEGORY_DANGEROUS_CONTENT",
                        threshold: "BLOCK_MEDIUM_AND_ABOVE"
                    }
                ]
            })
        });

        if (!response.ok) {
            throw new Error(`Gemini API error: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
            return data.candidates[0].content.parts[0].text;
        } else {
            throw new Error('Invalid response format from Gemini API');
        }
    } catch (error) {
        console.error('Gemini API Error:', error);
        return 'I apologize, but I\'m having trouble processing your question right now. Please try again in a moment, or rephrase your question.';
    }
}

// Chat endpoint
app.post('/api/chat', async (req, res) => {
    const { message, userId = 'default_user' } = req.body;
    
    if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Message is required and must be a string' });
    }

    try {
        // Get AI response from Gemini
        const aiResponse = await callGeminiAPI(message);
        
        // Save to database
        db.run(
            'INSERT INTO chat_history (user_id, message, response) VALUES (?, ?, ?)',
            [userId, message, aiResponse],
            function(err) {
                if (err) {
                    console.error('Database error:', err);
                }
            }
        );

        res.json({
            success: true,
            response: aiResponse,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Chat endpoint error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to process your message'
        });
    }
});

// Get chat history endpoint
app.get('/api/chat/history/:userId?', (req, res) => {
    const userId = req.params.userId || 'default_user';
    const limit = parseInt(req.query.limit) || 50;
    
    db.all(
        'SELECT message, response, timestamp FROM chat_history WHERE user_id = ? ORDER BY timestamp DESC LIMIT ?',
        [userId, limit],
        (err, rows) => {
            if (err) {
                console.error('Database error:', err);
                return res.status(500).json({ error: 'Failed to fetch chat history' });
            }
            
            res.json({
                success: true,
                history: rows.reverse() // Show oldest first
            });
        }
    );
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'healthy', 
        timestamp: new Date().toISOString(),
        geminiConfigured: GEMINI_API_KEY !== 'YOUR_GEMINI_API_KEY_HERE'
    });
});

// Serve the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Server error:', error);
    res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
    console.log(`SmartyCaps server running on http://localhost:${PORT}`);
    console.log(`Gemini API configured: ${GEMINI_API_KEY !== 'YOUR_GEMINI_API_KEY_HERE'}`);
    
    if (GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
        console.log('\n⚠️  WARNING: Please set your GEMINI_API_KEY environment variable');
        console.log('   You can get your API key from: https://makersuite.google.com/app/apikey');
    }
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\nShutting down server...');
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err);
        } else {
            console.log('Database connection closed.');
        }
        process.exit(0);
    });
});