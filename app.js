// Enhanced SmartyCaps Educational Platform - JavaScript

// Application Data
const appData = {
  "platform_config": {
    "name": "SmartyCaps Enhanced",
    "version": "2.0",
    "target_grades": "1-12",
    "primary_focus": "STEM + Holistic Learning",
    "deployment": "Rural + Urban"
  },
  "users": {
    "students": [
      {
        "id": 1,
        "name": "Priya Sharma",
        "grade": 9,
        "village": "Rampura, Karnataka",
        "streak": 15,
        "totalPoints": 2450,
        "level": "Advanced Learner",
        "badges": ["Science Explorer", "Math Wizard", "Coding Rookie", "Streak Master", "Emotion Aware"],
        "completedLessons": 45,
        "currentMood": "Focused",
        "moodHistory": ["Happy", "Focused", "Excited", "Calm", "Motivated"],
        "subjects": ["Physics", "Chemistry", "Mathematics", "Biology", "Computer Science"],
        "weakAreas": ["Organic Chemistry", "Trigonometry"],
        "strongAreas": ["Physics", "Programming"],
        "examGoals": ["JEE Main", "JEE Advanced"],
        "offlineProgress": 85,
        "lastSync": "2025-09-02T10:30:00"
      },
      {
        "id": 2,
        "name": "Arjun Patel",
        "grade": 11,
        "village": "Bharuch, Gujarat",
        "streak": 23,
        "totalPoints": 3680,
        "level": "STEM Champion",
        "badges": ["Physics Master", "Code Warrior", "Problem Solver", "Community Helper", "Wellness Mentor"],
        "completedLessons": 67,
        "currentMood": "Motivated",
        "moodHistory": ["Excited", "Motivated", "Focused", "Happy", "Determined"],
        "subjects": ["Physics", "Chemistry", "Mathematics", "Computer Science"],
        "weakAreas": ["Coordinate Geometry"],
        "strongAreas": ["Mechanics", "Data Structures"],
        "examGoals": ["JEE Advanced", "KVPY"],
        "offlineProgress": 92,
        "lastSync": "2025-09-02T11:15:00"
      }
    ]
  },
  "learning_content": {
    "daily_capsules": [
      {
        "id": 1,
        "title": "Newton's Laws of Motion",
        "subject": "Physics",
        "grade": 9,
        "duration": 8,
        "points": 50,
        "difficulty": "Intermediate",
        "languages": ["Hindi", "English", "Gujarati"],
        "offline_available": true,
        "emotion_tags": ["Curiosity", "Wonder"],
        "prerequisites": ["Basic Mechanics"],
        "learning_outcomes": ["Understand inertia", "Apply Newton's laws", "Solve motion problems"]
      },
      {
        "id": 2,
        "title": "Photosynthesis Pathway",
        "subject": "Biology",
        "grade": 10,
        "duration": 12,
        "points": 40,
        "difficulty": "Beginner",
        "languages": ["Hindi", "English", "Tamil"],
        "offline_available": true,
        "emotion_tags": ["Wonder", "Environmental Awareness"],
        "prerequisites": ["Plant Structure"],
        "learning_outcomes": ["Understand photosynthesis", "Identify plant parts", "Environmental importance"]
      },
      {
        "id": 3,
        "title": "Quadratic Equations",
        "subject": "Mathematics",
        "grade": 10,
        "duration": 15,
        "points": 60,
        "difficulty": "Advanced",
        "languages": ["Hindi", "English", "Kannada"],
        "offline_available": true,
        "emotion_tags": ["Problem-solving", "Achievement"],
        "prerequisites": ["Linear Equations"],
        "learning_outcomes": ["Solve quadratic equations", "Graphical interpretation", "Real-world applications"]
      }
    ],
    "coding_challenges": [
      {
        "id": 1,
        "title": "Hello World in Multiple Languages",
        "difficulty": "Beginner",
        "languages": ["Python", "JavaScript", "Java"],
        "points": 25,
        "timeLimit": 10,
        "description": "Write your first program in different programming languages",
        "hints": ["Use print() in Python", "Use console.log() in JavaScript"],
        "offline_available": true
      },
      {
        "id": 2,
        "title": "Smart Calculator",
        "difficulty": "Intermediate",
        "languages": ["Python", "JavaScript"],
        "points": 75,
        "timeLimit": 30,
        "description": "Build a calculator with basic arithmetic operations",
        "hints": ["Handle division by zero", "Add input validation"],
        "offline_available": true
      },
      {
        "id": 3,
        "title": "Pattern Generator",
        "difficulty": "Advanced",
        "languages": ["Python"],
        "points": 100,
        "timeLimit": 45,
        "description": "Create beautiful ASCII patterns using loops",
        "hints": ["Use nested loops", "Think about symmetry"],
        "offline_available": true
      }
    ],
    "exam_prep": [
      {
        "id": 1,
        "exam": "JEE Main",
        "subject": "Physics",
        "question": "A ball is thrown vertically upward with initial velocity 20 m/s. Calculate maximum height reached.",
        "options": ["15 m", "20 m", "25 m", "30 m"],
        "correct": 1,
        "explanation": "Using v² = u² + 2as, where v=0 at max height, u=20 m/s, a=-10 m/s². Height = u²/2g = 400/20 = 20 m",
        "difficulty": "Medium",
        "time": 120,
        "topics": ["Kinematics", "Projectile Motion"]
      },
      {
        "id": 2,
        "exam": "NEET",
        "subject": "Biology",
        "question": "Which organelle is known as the powerhouse of the cell?",
        "options": ["Nucleus", "Mitochondria", "Ribosome", "Golgi body"],
        "correct": 1,
        "explanation": "Mitochondria produce ATP through cellular respiration, providing energy for cellular processes",
        "difficulty": "Easy",
        "time": 60,
        "topics": ["Cell Biology", "Organelles"]
      }
    ]
  },
  "gamification": {
    "points_system": {
      "lesson_completion": 50,
      "quiz_perfect": 25,
      "daily_streak": 10,
      "lab_experiment": 75,
      "coding_challenge": 100,
      "peer_help": 30,
      "mood_check": 5
    },
    "badges": [
      {"name": "First Steps", "description": "Complete first lesson", "rarity": "Common", "icon": "🎯"},
      {"name": "Streak Master", "description": "7-day learning streak", "rarity": "Rare", "icon": "🔥"},
      {"name": "STEM Champion", "description": "Excel in all STEM subjects", "rarity": "Epic", "icon": "🏆"},
      {"name": "Code Warrior", "description": "Complete 10 coding challenges", "rarity": "Legendary", "icon": "⚔️"},
      {"name": "Emotion Aware", "description": "Track mood for 5 days", "rarity": "Rare", "icon": "🧠"},
      {"name": "Lab Expert", "description": "Complete 5 virtual experiments", "rarity": "Epic", "icon": "🔬"},
      {"name": "Peer Mentor", "description": "Help 10 classmates", "rarity": "Rare", "icon": "🤝"}
    ]
  },
  "ai_responses": [
    {
      "question": "newton's laws",
      "answer": "Newton's three laws of motion are fundamental principles in physics: 1) An object at rest stays at rest unless acted upon by a force (Law of Inertia), 2) Force equals mass times acceleration (F=ma), 3) For every action, there's an equal and opposite reaction. These laws help us understand how objects move!"
    },
    {
      "question": "photosynthesis",
      "answer": "Photosynthesis is how plants make their own food! They use sunlight, carbon dioxide from air, and water from soil to produce glucose and oxygen. The equation is: 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂. This process happens in chloroplasts and is vital for life on Earth!"
    },
    {
      "question": "quadratic equations",
      "answer": "Quadratic equations have the form ax² + bx + c = 0. You can solve them using: 1) Factoring, 2) Completing the square, or 3) The quadratic formula: x = (-b ± √(b²-4ac))/2a. They're used in physics for projectile motion, economics for profit optimization, and engineering!"
    },
    {
      "question": "programming loops",
      "answer": "Loops let you repeat code efficiently! There are three main types: 1) For loops - when you know how many times to repeat, 2) While loops - repeat while a condition is true, 3) Do-while loops - execute at least once. They're essential for automation and processing data!"
    }
  ]
};

// Global State
let currentStudent = appData.users.students[0];
let currentLanguage = 'en';
let currentExam = 'jee';
let currentSection = 'dashboard';
let currentMood = 'focused';
let offlineMode = false;
let testInProgress = false;
let currentQuestion = 0;
let testQuestions = [];
let selectedAnswer = null;
let currentChallenge = null;
let currentLab = null;

// Global function declarations for HTML onclick handlers
window.showSection = showSection;
window.startCapsule = startCapsule;
window.bookmarkCapsule = bookmarkCapsule;
window.enterLab = enterLab;
window.runExperiment = runExperiment;
window.observeResults = observeResults;
window.resetExperiment = resetExperiment;
window.closeLab = closeLab;
window.startChallenge = startChallenge;
window.runCode = runCode;
window.submitCode = submitCode;
window.getHint = getHint;
window.resetCode = resetCode;
window.closeEditor = closeEditor;
window.selectExam = selectExam;
window.startQuickPractice = startQuickPractice;
window.startFullTest = startFullTest;
window.startTopicPractice = startTopicPractice;
window.startWeakAreas = startWeakAreas;
window.pauseTest = pauseTest;
window.endTest = endTest;
window.markForReview = markForReview;
window.clearResponse = clearResponse;
window.nextQuestion = nextQuestion;
window.previousQuestion = previousQuestion;
window.askAbout = askAbout;
window.sendChatMessage = sendChatMessage;
window.askQuickQuestion = askQuickQuestion;
window.rateResponse = rateResponse;
window.attachFile = attachFile;
window.voiceInput = voiceInput;
window.showCommunitySection = showCommunitySection;
window.createStudyGroup = createStudyGroup;
window.joinGroup = joinGroup;
window.viewGroup = viewGroup;
window.startDiscussion = startDiscussion;
window.viewDiscussion = viewDiscussion;
window.setMood = setMood;
window.saveMoodEntry = saveMoodEntry;
window.startImprovement = startImprovement;
window.showNotifications = showNotifications;
window.closeNotifications = closeNotifications;
window.showUserMenu = showUserMenu;
window.closeUserMenu = closeUserMenu;
window.editProfile = editProfile;
window.viewProgress = viewProgress;
window.showSettings = showSettings;
window.switchUser = switchUser;
window.shareProgress = shareProgress;
window.logout = logout;

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    updateGreeting();
    loadDashboard();
    simulateSyncStatus();
    
    // Initialize charts after a short delay
    setTimeout(initializeCharts, 1000);
});

// App Initialization
function initializeApp() {
    updateStudentProfile();
    updateMoodDisplay();
    loadRecentAchievements();
    simulateOfflineMode();
    updateSyncIndicator();
    
    // Set initial greeting based on time
    updateGreeting();
}

// Event Listeners Setup
function setupEventListeners() {
    // Navigation items - Fixed navigation bug
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const section = item.getAttribute('data-section');
            if (section) {
                console.log('Navigating to:', section);
                showSection(section);
                setActiveNavItem(item);
            }
        });
    });
    
    // Language selector
    const languageSelector = document.getElementById('languageSelector');
    if (languageSelector) {
        languageSelector.addEventListener('change', (e) => {
            changeLanguage(e.target.value);
        });
    }
    
    // Chat input
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendChatMessage();
            }
        });
    }
    
    // Code input with tab support
    const codeInput = document.getElementById('codeInput');
    if (codeInput) {
        codeInput.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = e.target.selectionStart;
                const end = e.target.selectionEnd;
                e.target.value = e.target.value.substring(0, start) + '    ' + e.target.value.substring(end);
                e.target.selectionStart = e.target.selectionEnd = start + 4;
            }
        });
    }
    
    // Option buttons for practice tests
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('option-btn')) {
            selectOption(parseInt(e.target.dataset.option));
        }
    });
    
    // Mobile navigation toggle
    const navToggle = document.getElementById('navToggle');
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileNav);
    }
}

// Navigation Functions - Fixed the critical bug
function showSection(sectionId) {
    console.log('ShowSection called with:', sectionId);
    
    // Close any open full-screen interfaces first
    const codeEditor = document.getElementById('codeEditor');
    const labInterface = document.getElementById('labInterface');
    const practiceInterface = document.getElementById('practiceInterface');
    
    if (codeEditor && !codeEditor.classList.contains('hidden')) {
        codeEditor.classList.add('hidden');
    }
    if (labInterface && !labInterface.classList.contains('hidden')) {
        labInterface.classList.add('hidden');
    }
    if (practiceInterface && !practiceInterface.classList.contains('hidden')) {
        practiceInterface.classList.add('hidden');
    }
    
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionId;
        console.log('Successfully activated section:', sectionId);
    } else {
        console.error('Section not found:', sectionId);
        return;
    }
    
    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const activeNavItem = document.querySelector(`[data-section="${sectionId}"]`);
    if (activeNavItem) {
        activeNavItem.classList.add('active');
    }
    
    // Load section-specific content
    switch(sectionId) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'capsules':
            loadKnowledgeCapsules();
            break;
        case 'coding':
            loadCodingChallenges();
            break;
        case 'exam-prep':
            loadExamPrep();
            break;
        case 'ai-tutor':
            focusChatInput();
            break;
        case 'community':
            loadCommunityContent();
            break;
        case 'wellness':
            loadWellnessData();
            break;
        case 'analytics':
            setTimeout(updateAnalyticsCharts, 100);
            break;
    }
    
    showNotification(`Navigated to ${sectionId.replace('-', ' ').toUpperCase()}`, 'info');
}

function setActiveNavItem(activeItem) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    if (activeItem) {
        activeItem.classList.add('active');
    }
}

function toggleMobileNav() {
    const navItems = document.querySelector('.nav-items');
    if (navItems) {
        navItems.classList.toggle('active');
    }
}

// Dashboard Functions
function loadDashboard() {
    updateStudentProfile();
    loadRecentAchievements();
    updateSubjectProgress();
}

function updateStudentProfile() {
    const elements = {
        studentStreak: document.getElementById('studentStreak'),
        studentPoints: document.getElementById('studentPoints'),
        studentLevel: document.getElementById('studentLevel'),
        completedLessons: document.getElementById('completedLessons')
    };
    
    if (elements.studentStreak) elements.studentStreak.textContent = currentStudent.streak;
    if (elements.studentPoints) elements.studentPoints.textContent = currentStudent.totalPoints;
    if (elements.studentLevel) elements.studentLevel.textContent = currentStudent.level;
    if (elements.completedLessons) elements.completedLessons.textContent = currentStudent.completedLessons;
}

function updateGreeting() {
    const hour = new Date().getHours();
    let greeting = "";
    
    if (hour < 12) {
        greeting = "Good morning";
    } else if (hour < 17) {
        greeting = "Good afternoon";
    } else {
        greeting = "Good evening";
    }
    
    const greetingEl = document.getElementById('welcomeGreeting');
    if (greetingEl) {
        greetingEl.textContent = `${greeting}, ${currentStudent.name.split(' ')[0]}! 🌅`;
    }
}

function loadRecentAchievements() {
    const achievementsContainer = document.getElementById('recentAchievements');
    if (!achievementsContainer) return;
    
    achievementsContainer.innerHTML = '';
    
    appData.gamification.badges.slice(0, 4).forEach(badge => {
        const achievementEl = document.createElement('div');
        achievementEl.className = 'achievement-item';
        achievementEl.innerHTML = `
            <div class="achievement-icon">${badge.icon}</div>
            <div class="achievement-name">${badge.name}</div>
        `;
        achievementEl.onclick = () => showNotification(`${badge.name}: ${badge.description}`, 'info');
        achievementsContainer.appendChild(achievementEl);
    });
}

function updateSubjectProgress() {
    const subjects = [
        { name: 'Physics', progress: 85, icon: '⚛️' },
        { name: 'Chemistry', progress: 78, icon: '🧪' },
        { name: 'Mathematics', progress: 92, icon: '📐' },
        { name: 'Biology', progress: 88, icon: '🌱' }
    ];
    
    subjects.forEach(subject => {
        const progressBar = document.querySelector(`.subject-item.${subject.name.toLowerCase()} .progress-fill`);
        const scoreEl = document.querySelector(`.subject-item.${subject.name.toLowerCase()} .subject-score`);
        
        if (progressBar) progressBar.style.width = `${subject.progress}%`;
        if (scoreEl) scoreEl.textContent = `${subject.progress}%`;
    });
}

// Knowledge Capsules
function loadKnowledgeCapsules() {
    const capsulesGrid = document.getElementById('capsulesGrid');
    if (!capsulesGrid) return;
    
    capsulesGrid.innerHTML = '';
    
    appData.learning_content.daily_capsules.forEach(capsule => {
        const capsuleCard = document.createElement('div');
        capsuleCard.className = 'capsule-card';
        capsuleCard.innerHTML = `
            <div class="capsule-header">
                <span class="capsule-badge ${capsule.difficulty.toLowerCase()}">${capsule.difficulty}</span>
                <span class="capsule-language">🇮🇳 ${capsule.languages[0]}</span>
            </div>
            <h3>${capsule.title}</h3>
            <p>${capsule.learning_outcomes.join(', ')}</p>
            <div class="capsule-details">
                <span class="detail-item">${getSubjectIcon(capsule.subject)} ${capsule.subject}</span>
                <span class="detail-item">📊 Grade ${capsule.grade}</span>
                <span class="detail-item">⏱️ ${capsule.duration} mins</span>
                <span class="detail-item">🌟 ${capsule.points} points</span>
            </div>
            <div class="capsule-actions">
                <button class="btn btn--primary" onclick="startCapsule(${capsule.id})">Start Learning</button>
                <button class="btn btn--outline" onclick="bookmarkCapsule(${capsule.id})">📚 Save</button>
            </div>
        `;
        capsulesGrid.appendChild(capsuleCard);
    });
}

function startCapsule(capsuleId) {
    const capsule = appData.learning_content.daily_capsules.find(c => c.id === capsuleId);
    if (!capsule) return;
    
    showNotification(`Starting lesson: ${capsule.title}`, 'success');
    
    // Simulate lesson completion
    setTimeout(() => {
        currentStudent.totalPoints += capsule.points;
        currentStudent.completedLessons += 1;
        updateStudentProfile();
        showNotification(`Completed: ${capsule.title} (+${capsule.points} points)`, 'success');
        
        // Award achievement if first lesson
        if (currentStudent.completedLessons === 1) {
            showNotification('Achievement Unlocked: First Steps! 🎯', 'success');
        }
    }, 3000);
}

function bookmarkCapsule(capsuleId) {
    showNotification('Lesson saved to your bookmarks! 📚', 'success');
}

// STEM Labs
function enterLab(labType) {
    currentLab = labType;
    const labInterface = document.getElementById('labInterface');
    const labTitle = document.getElementById('labTitle');
    const experimentArea = document.getElementById('experimentArea');
    const equipmentList = document.getElementById('equipmentList');
    
    if (!labInterface || !labTitle) return;
    
    labInterface.classList.remove('hidden');
    
    const labConfigs = {
        chemistry: {
            title: 'Virtual Chemistry Lab',
            instructions: 'Welcome to the chemistry lab! Select an experiment to begin.',
            equipment: ['Beakers', 'Burette', 'pH Strips', 'Test Tubes', 'Bunsen Burner', 'Safety Goggles']
        },
        physics: {
            title: 'Physics Simulation Center',
            instructions: 'Explore physics through interactive simulations.',
            equipment: ['Oscilloscope', 'Multimeter', 'Force Sensors', 'Motion Detectors', 'Pendulum', 'Circuit Board']
        },
        biology: {
            title: 'Biology Microscopy Lab',
            instructions: 'Observe microscopic life and cellular structures.',
            equipment: ['Microscope', 'Slides', 'Cover Slips', 'Staining Kit', 'Specimen Samples', 'Camera']
        }
    };
    
    const config = labConfigs[labType];
    labTitle.textContent = config.title;
    
    if (experimentArea) {
        experimentArea.innerHTML = `
            <div class="experiment-placeholder">
                <p id="experimentInstructions">${config.instructions}</p>
                <div class="experiment-controls" id="experimentControls">
                    <button class="btn btn--primary" onclick="runExperiment()">🧪 Start Experiment</button>
                    <button class="btn btn--secondary" onclick="observeResults()">🔍 Observe</button>
                </div>
            </div>
        `;
    }
    
    if (equipmentList) {
        equipmentList.innerHTML = config.equipment.map(item => 
            `<div class="equipment-item">${item}</div>`
        ).join('');
    }
    
    showNotification(`Entering ${config.title}`, 'info');
}

function runExperiment() {
    const instructions = document.getElementById('experimentInstructions');
    if (!instructions) return;
    
    instructions.textContent = 'Experiment in progress... Observe the reactions carefully!';
    
    setTimeout(() => {
        instructions.textContent = 'Experiment completed successfully! Record your observations.';
        currentStudent.totalPoints += 30;
        updateStudentProfile();
        showNotification('Lab experiment completed! +30 points', 'success');
    }, 2500);
}

function observeResults() {
    showNotification('Great observation skills! Keep recording your findings.', 'info');
}

function resetExperiment() {
    const instructions = document.getElementById('experimentInstructions');
    if (instructions) {
        instructions.textContent = 'Lab reset. Ready for a new experiment!';
    }
}

function closeLab() {
    const labInterface = document.getElementById('labInterface');
    if (labInterface) {
        labInterface.classList.add('hidden');
    }
    currentLab = null;
}

// Coding Challenges
function loadCodingChallenges() {
    const challengesGrid = document.getElementById('challengesGrid');
    if (!challengesGrid) return;
    
    challengesGrid.innerHTML = '';
    
    appData.learning_content.coding_challenges.forEach(challenge => {
        const challengeCard = document.createElement('div');
        challengeCard.className = 'challenge-card';
        challengeCard.innerHTML = `
            <div class="challenge-header">
                <h3>${challenge.title}</h3>
                <span class="difficulty-badge ${challenge.difficulty.toLowerCase()}">${challenge.difficulty}</span>
            </div>
            <p>${challenge.description}</p>
            <div class="challenge-meta">
                <span class="meta-tag">💻 ${challenge.languages.join(', ')}</span>
                <span class="meta-tag">🌟 ${challenge.points} points</span>
                <span class="meta-tag">⏱️ ${challenge.timeLimit} mins</span>
            </div>
            <button class="btn btn--primary" onclick="startChallenge(${challenge.id})">Start Challenge</button>
        `;
        challengesGrid.appendChild(challengeCard);
    });
}

function startChallenge(challengeId) {
    currentChallenge = appData.learning_content.coding_challenges.find(c => c.id === challengeId);
    if (!currentChallenge) return;
    
    const codeEditor = document.getElementById('codeEditor');
    if (!codeEditor) return;
    
    // Populate editor
    document.getElementById('challengeTitle').textContent = currentChallenge.title;
    document.getElementById('problemDescription').textContent = currentChallenge.description;
    
    const difficultyBadge = document.getElementById('difficultyBadge');
    difficultyBadge.textContent = currentChallenge.difficulty;
    difficultyBadge.className = `difficulty-badge ${currentChallenge.difficulty.toLowerCase()}`;
    
    document.getElementById('pointsBadge').textContent = `${currentChallenge.points} Points`;
    
    // Set default code
    const codeInput = document.getElementById('codeInput');
    const defaultCode = {
        'python': '# Write your Python code here\nprint("Hello, World!")',
        'javascript': '// Write your JavaScript code here\nconsole.log("Hello, World!");',
        'java': '// Write your Java code here\npublic class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}'
    };
    
    codeInput.value = defaultCode[currentChallenge.languages[0].toLowerCase()] || '// Write your code here';
    
    // Load hints
    const hintsContainer = document.getElementById('hintsContainer');
    if (hintsContainer && currentChallenge.hints) {
        hintsContainer.innerHTML = currentChallenge.hints.map(hint => `<p>• ${hint}</p>`).join('');
    }
    
    codeEditor.classList.remove('hidden');
    showNotification(`Challenge started: ${currentChallenge.title}`, 'info');
}

function runCode() {
    const codeInput = document.getElementById('codeInput');
    const codeOutput = document.getElementById('codeOutput');
    
    if (!codeInput || !codeOutput) return;
    
    const code = codeInput.value;
    
    // Simple code execution simulation
    let output = '';
    let isSuccess = false;
    
    if (code.includes('print(') || code.includes('console.log') || code.includes('System.out.println')) {
        // Extract content between quotes
        const matches = code.match(/["'`](.*?)["'`]/g);
        if (matches) {
            output = matches.map(match => match.slice(1, -1)).join('\n');
            isSuccess = true;
        } else {
            output = 'Code executed successfully!';
            isSuccess = true;
        }
    } else if (code.trim().length > 10) {
        output = 'Code compiled. Add print statements to see output.';
        isSuccess = true;
    } else {
        output = 'Please write some code first!';
    }
    
    codeOutput.textContent = output;
    codeOutput.style.color = isSuccess ? 'var(--color-success)' : 'var(--color-warning)';
    
    // Update test cases
    updateTestCases(isSuccess);
    
    showNotification('Code executed!', isSuccess ? 'success' : 'warning');
}

function updateTestCases(passed) {
    const testCases = document.querySelectorAll('.test-case');
    testCases.forEach(testCase => {
        const status = testCase.querySelector('.test-status');
        if (passed) {
            status.textContent = '✅';
            testCase.classList.remove('pending');
            testCase.classList.add('passed');
        } else {
            status.textContent = '❌';
            testCase.classList.remove('pending');
            testCase.classList.add('failed');
        }
    });
}

function submitCode() {
    const codeInput = document.getElementById('codeInput');
    if (!codeInput || !currentChallenge) return;
    
    const code = codeInput.value.trim();
    
    if (code.length > 20) {
        currentStudent.totalPoints += currentChallenge.points;
        updateStudentProfile();
        showNotification(`Challenge completed! +${currentChallenge.points} points`, 'success');
        closeEditor();
        
        // Check for coding achievements
        const codingChallengesCompleted = 16; // Simulated
        if (codingChallengesCompleted === 10) {
            showNotification('Achievement Unlocked: Code Warrior! ⚔️', 'success');
        }
    } else {
        showNotification('Please write more code before submitting!', 'warning');
    }
}

function getHint() {
    if (currentChallenge && currentChallenge.hints) {
        const randomHint = currentChallenge.hints[Math.floor(Math.random() * currentChallenge.hints.length)];
        showNotification(`Hint: ${randomHint}`, 'info');
    }
}

function resetCode() {
    const codeInput = document.getElementById('codeInput');
    if (codeInput) {
        codeInput.value = '# Write your code here...';
        const codeOutput = document.getElementById('codeOutput');
        if (codeOutput) {
            codeOutput.textContent = 'Click "Run Code" to see output';
            codeOutput.style.color = 'var(--color-text-secondary)';
        }
    }
}

function closeEditor() {
    const codeEditor = document.getElementById('codeEditor');
    if (codeEditor) {
        codeEditor.classList.add('hidden');
    }
    currentChallenge = null;
}

// Exam Preparation
function loadExamPrep() {
    selectExam('jee'); // Default selection
}

function selectExam(examType) {
    currentExam = examType;
    
    document.querySelectorAll('.exam-card').forEach(card => {
        card.classList.remove('active');
    });
    
    const targetCard = document.querySelector(`.exam-card.${examType}`);
    if (targetCard) {
        targetCard.classList.add('active');
    }
    
    showNotification(`Selected ${examType.toUpperCase()} preparation mode`, 'info');
}

function startQuickPractice() {
    startPracticeTest('quick', 10);
}

function startFullTest() {
    startPracticeTest('full', 50);
}

function startTopicPractice() {
    startPracticeTest('topic', 20);
}

function startWeakAreas() {
    startPracticeTest('weak', 15);
}

function startPracticeTest(mode, questionCount) {
    testQuestions = appData.learning_content.exam_prep.slice(0, questionCount);
    currentQuestion = 0;
    selectedAnswer = null;
    testInProgress = true;
    
    const practiceInterface = document.getElementById('practiceInterface');
    if (practiceInterface) {
        practiceInterface.classList.remove('hidden');
        loadCurrentQuestion();
        startTimer(mode === 'full' ? 180 : mode === 'topic' ? 30 : 15); // minutes
        
        // Populate question navigator
        populateQuestionNavigator();
    }
    
    showNotification(`${mode.charAt(0).toUpperCase() + mode.slice(1)} practice test started!`, 'success');
}

function loadCurrentQuestion() {
    if (currentQuestion >= testQuestions.length) {
        endTest();
        return;
    }
    
    const question = testQuestions[currentQuestion];
    
    document.getElementById('questionCounter').textContent = `Question ${currentQuestion + 1} of ${testQuestions.length}`;
    document.getElementById('testType').textContent = `${question.subject} - ${question.exam}`;
    document.getElementById('questionText').textContent = question.question;
    
    const optionsContainer = document.getElementById('optionsContainer');
    if (optionsContainer) {
        optionsContainer.innerHTML = '';
        question.options.forEach((option, index) => {
            const optionBtn = document.createElement('button');
            optionBtn.className = 'option-btn';
            optionBtn.dataset.option = index;
            optionBtn.textContent = `${String.fromCharCode(65 + index)}) ${option}`;
            optionsContainer.appendChild(optionBtn);
        });
    }
    
    selectedAnswer = null;
    updateQuestionNavigator();
}

function selectOption(optionIndex) {
    selectedAnswer = optionIndex;
    
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    const selectedBtn = document.querySelector(`[data-option="${optionIndex}"]`);
    if (selectedBtn) {
        selectedBtn.classList.add('selected');
    }
}

function nextQuestion() {
    if (selectedAnswer === null) {
        showNotification('Please select an answer first', 'warning');
        return;
    }
    
    // Check answer and award points
    const question = testQuestions[currentQuestion];
    if (selectedAnswer === question.correct) {
        currentStudent.totalPoints += 10;
        updateStudentProfile();
    }
    
    currentQuestion++;
    loadCurrentQuestion();
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadCurrentQuestion();
    }
}

function markForReview() {
    showNotification('Question marked for review', 'info');
    // Add visual indicator
    const navNumber = document.querySelector(`.nav-number[data-question="${currentQuestion}"]`);
    if (navNumber) {
        navNumber.classList.add('marked');
    }
}

function clearResponse() {
    selectedAnswer = null;
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    showNotification('Response cleared', 'info');
}

function pauseTest() {
    showNotification('Test paused. Click resume to continue.', 'info');
}

function endTest() {
    testInProgress = false;
    const practiceInterface = document.getElementById('practiceInterface');
    if (practiceInterface) {
        practiceInterface.classList.add('hidden');
    }
    showNotification('Test completed! Check your performance in analytics.', 'success');
}

function populateQuestionNavigator() {
    const navigator = document.getElementById('questionNavigator');
    if (!navigator) return;
    
    navigator.innerHTML = '';
    testQuestions.forEach((_, index) => {
        const navBtn = document.createElement('button');
        navBtn.className = 'nav-number';
        navBtn.dataset.question = index;
        navBtn.textContent = index + 1;
        navBtn.onclick = () => jumpToQuestion(index);
        navigator.appendChild(navBtn);
    });
}

function updateQuestionNavigator() {
    document.querySelectorAll('.nav-number').forEach(btn => {
        btn.classList.remove('current');
    });
    
    const currentBtn = document.querySelector(`[data-question="${currentQuestion}"]`);
    if (currentBtn) {
        currentBtn.classList.add('current');
    }
}

function jumpToQuestion(questionIndex) {
    currentQuestion = questionIndex;
    loadCurrentQuestion();
}

function startTimer(minutes) {
    let timeLeft = minutes * 60;
    const timerEl = document.getElementById('timeRemaining');
    
    const timer = setInterval(() => {
        const mins = Math.floor(timeLeft / 60);
        const secs = timeLeft % 60;
        
        if (timerEl) {
            timerEl.textContent = `⏱️ ${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }
        
        timeLeft--;
        
        if (timeLeft < 0) {
            clearInterval(timer);
            endTest();
            showNotification('Time\'s up! Test submitted automatically.', 'warning');
        }
    }, 1000);
}

// AI Tutor
function sendChatMessage() {
    const chatInput = document.getElementById('chatInput');
    if (!chatInput) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    addChatMessage(message, 'user');
    chatInput.value = '';
    
    // Show typing indicator
    setTimeout(() => {
        const response = generateAIResponse(message);
        addChatMessage(response, 'ai');
    }, 1500);
}

function addChatMessage(message, sender) {
    const chatContainer = document.getElementById('chatContainer');
    if (!chatContainer) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    
    const avatar = sender === 'ai' ? '🤖' : '👩‍🎓';
    const timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-content">
            <p>${message}</p>
            ${sender === 'ai' ? `
                <div class="message-actions">
                    <button class="btn btn--sm btn--outline" onclick="rateResponse('helpful')">👍 Helpful</button>
                    <button class="btn btn--sm btn--outline" onclick="rateResponse('not-helpful')">👎</button>
                </div>
            ` : ''}
            <span class="message-time">${timestamp}</span>
        </div>
    `;
    
    chatContainer.appendChild(messageDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function generateAIResponse(question) {
    const lowerQuestion = question.toLowerCase();
    
    // Check for predefined responses
    for (let response of appData.ai_responses) {
        if (lowerQuestion.includes(response.question)) {
            return response.answer;
        }
    }
    
    // Generate contextual responses
    if (lowerQuestion.includes('physics') || lowerQuestion.includes('force') || lowerQuestion.includes('motion')) {
        return "Great physics question! Physics is all about understanding how things move and interact. I can help explain concepts like forces, energy, waves, electricity, and more. What specific physics topic would you like to explore?";
    } else if (lowerQuestion.includes('chemistry') || lowerQuestion.includes('reaction') || lowerQuestion.includes('molecule')) {
        return "Chemistry is fascinating! It's the study of matter and how atoms combine to form molecules. I can help you understand chemical reactions, the periodic table, bonding, and more. What chemistry concept can I explain?";
    } else if (lowerQuestion.includes('math') || lowerQuestion.includes('equation') || lowerQuestion.includes('calculate')) {
        return "Mathematics is the language of the universe! Whether it's algebra, geometry, calculus, or statistics, I'm here to help you understand the concepts and solve problems step by step. What math topic are you working on?";
    } else if (lowerQuestion.includes('biology') || lowerQuestion.includes('cell') || lowerQuestion.includes('plant') || lowerQuestion.includes('animal')) {
        return "Biology is the study of life in all its amazing forms! From tiny cells to complex ecosystems, I can help you understand living organisms and their processes. What aspect of biology interests you?";
    } else if (lowerQuestion.includes('code') || lowerQuestion.includes('program') || lowerQuestion.includes('python') || lowerQuestion.includes('javascript')) {
        return "Programming is like learning a new language to talk to computers! I can help you with Python, JavaScript, and programming concepts like loops, functions, and problem-solving. What coding challenge are you working on?";
    } else {
        return "That's a great question! I'm here to help you learn and understand complex concepts in a simple way. I specialize in Physics, Chemistry, Mathematics, Biology, and Programming. Feel free to ask me anything about these subjects, and I'll explain it step by step! 🌟";
    }
}

function askAbout(subject) {
    const questions = {
        'physics': 'Can you explain the basics of physics and its main branches?',
        'chemistry': 'What are the fundamental concepts in chemistry I should know?',
        'math': 'How can I improve my problem-solving skills in mathematics?',
        'biology': 'What are the key biological processes I should understand?'
    };
    
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.value = questions[subject];
        sendChatMessage();
    }
}

function askQuickQuestion(questionKey) {
    const questions = {
        'explain-photosynthesis': 'How does photosynthesis work in plants?',
        'solve-quadratic': 'How do I solve quadratic equations step by step?',
        'newtons-laws': 'Can you explain Newton\'s three laws of motion?',
        'programming-loops': 'What are loops in programming and how do I use them?'
    };
    
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.value = questions[questionKey];
        sendChatMessage();
    }
}

function rateResponse(rating) {
    const message = rating === 'helpful' ? 'Thank you for the feedback!' : 'I\'ll try to improve my explanations';
    showNotification(message, 'info');
}

function attachFile() {
    showNotification('File attachment feature coming soon!', 'info');
}

function voiceInput() {
    showNotification('Voice input feature coming soon!', 'info');
}

function focusChatInput() {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        setTimeout(() => chatInput.focus(), 100);
    }
}

// Community Features
function loadCommunityContent() {
    showCommunitySection('groups');
}

function showCommunitySection(sectionName) {
    document.querySelectorAll('.community-content').forEach(content => {
        content.classList.remove('active');
    });
    
    document.querySelectorAll('.community-nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const targetContent = document.getElementById(`community-${sectionName}`);
    const targetBtn = document.querySelector(`[onclick="showCommunitySection('${sectionName}')"]`);
    
    if (targetContent) targetContent.classList.add('active');
    if (targetBtn) targetBtn.classList.add('active');
}

function createStudyGroup() {
    showNotification('Study group creation coming soon!', 'info');
}

function joinGroup(groupId) {
    showNotification(`Joining ${groupId} study group...`, 'success');
    setTimeout(() => {
        showNotification('Successfully joined the study group!', 'success');
    }, 1500);
}

function viewGroup(groupId) {
    showNotification(`Viewing ${groupId} group details...`, 'info');
}

function startDiscussion() {
    showNotification('Starting new discussion...', 'info');
}

function viewDiscussion(discussionId) {
    showNotification(`Opening discussion thread ${discussionId}...`, 'info');
}

// Wellness & Emotion Tracking
function loadWellnessData() {
    updateMoodDisplay();
    loadBadgesShowcase();
}

function setMood(moodName) {
    currentMood = moodName;
    
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const selectedBtn = document.querySelector(`[data-mood="${moodName}"]`);
    if (selectedBtn) {
        selectedBtn.classList.add('active');
    }
}

function saveMoodEntry() {
    if (!currentMood) {
        showNotification('Please select a mood first', 'warning');
        return;
    }
    
    currentStudent.currentMood = currentMood;
    currentStudent.totalPoints += 5; // Mood tracking points
    updateStudentProfile();
    updateMoodDisplay();
    
    showNotification(`Mood updated to ${currentMood}! +5 points for self-awareness`, 'success');
    
    // Update mood in header
    const moodText = document.getElementById('moodText');
    if (moodText) {
        moodText.textContent = currentMood.charAt(0).toUpperCase() + currentMood.slice(1);
    }
}

function updateMoodDisplay() {
    const moodEmojis = {
        happy: '😊',
        excited: '🤩',
        focused: '😌',
        calm: '😊',
        frustrated: '😤',
        confused: '😕',
        tired: '😴',
        motivated: '💪'
    };
    
    const currentMoodEl = document.getElementById('currentMood');
    const moodTextEl = document.getElementById('moodText');
    
    if (currentMoodEl) {
        currentMoodEl.textContent = moodEmojis[currentStudent.currentMood.toLowerCase()] || '😊';
    }
    
    if (moodTextEl) {
        moodTextEl.textContent = currentStudent.currentMood;
    }
}

function loadBadgesShowcase() {
    const badgesShowcase = document.getElementById('badgesShowcase');
    if (!badgesShowcase) return;
    
    badgesShowcase.innerHTML = '';
    
    appData.gamification.badges.forEach(badge => {
        const badgeEl = document.createElement('div');
        badgeEl.className = 'badge-showcase-item';
        badgeEl.innerHTML = `
            <div class="badge-showcase-icon">${badge.icon}</div>
            <div class="badge-showcase-name">${badge.name}</div>
        `;
        badgeEl.onclick = () => showNotification(`${badge.name}: ${badge.description}`, 'info');
        badgesShowcase.appendChild(badgeEl);
    });
}

// Analytics & Progress
function initializeCharts() {
    // Performance Chart
    const performanceCtx = document.getElementById('performanceChart');
    if (performanceCtx) {
        new Chart(performanceCtx, {
            type: 'bar',
            data: {
                labels: ['Physics', 'Chemistry', 'Math', 'Biology', 'Programming'],
                datasets: [{
                    label: 'Performance (%)',
                    data: [85, 78, 92, 88, 75],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { beginAtZero: true, max: 100 }
                }
            }
        });
    }

    // Accuracy Chart
    const accuracyCtx = document.getElementById('accuracyChart');
    if (accuracyCtx) {
        new Chart(accuracyCtx, {
            type: 'doughnut',
            data: {
                labels: ['Correct', 'Incorrect', 'Skipped'],
                datasets: [{
                    data: [78, 15, 7],
                    backgroundColor: ['#1FB8CD', '#DB4545', '#D2BA4C'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });
    }

    // Activity Chart
    const activityCtx = document.getElementById('activityChart');
    if (activityCtx) {
        new Chart(activityCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Study Hours',
                    data: [2.5, 3.2, 2.8, 3.5, 4.1, 1.8, 2.2],
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
    }

    // Mood Chart
    const moodCtx = document.getElementById('moodChart');
    if (moodCtx) {
        new Chart(moodCtx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Mood vs Performance',
                    data: [
                        {x: 85, y: 4.2}, {x: 78, y: 3.8}, {x: 92, y: 4.5},
                        {x: 88, y: 4.1}, {x: 75, y: 3.5}, {x: 82, y: 4.0}
                    ],
                    backgroundColor: '#1FB8CD',
                    borderColor: '#1FB8CD',
                    pointRadius: 8
                }]
            },
            options: {
                responsive: true,
                scales: {
                    x: { title: { display: true, text: 'Performance Score' } },
                    y: { title: { display: true, text: 'Mood Rating (1-5)' } }
                }
            }
        });
    }
}

function updateAnalyticsCharts() {
    // Refresh charts with latest data
    setTimeout(initializeCharts, 100);
}

function startImprovement(subject) {
    showNotification(`Starting focused practice for ${subject}...`, 'info');
    setTimeout(() => {
        showSection('capsules');
    }, 1000);
}

// Utility Functions
function getSubjectIcon(subject) {
    const icons = {
        'Physics': '⚛️',
        'Chemistry': '🧪',
        'Mathematics': '📐',
        'Biology': '🌱',
        'Computer Science': '💻'
    };
    return icons[subject] || '📚';
}

function changeLanguage(langCode) {
    currentLanguage = langCode;
    const languages = {
        'en': 'English',
        'hi': 'हिंदी',
        'ta': 'தமிழ்',
        'te': 'తెలుగు',
        'kn': 'ಕನ್ನಡ',
        'gu': 'ગુજરાતી'
    };
    
    showNotification(`Language changed to ${languages[langCode]}`, 'success');
    
    // Update some UI text based on language
    if (langCode === 'hi') {
        const welcomeMsg = document.querySelector('.welcome-message h2');
        if (welcomeMsg) {
            welcomeMsg.textContent = 'नमस्ते प्रिया! आज भी नई खोजों के लिए तैयार हैं? 🌅';
        }
    }
}

// Notification System
function showNotification(message, type = 'info', duration = 4000) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--color-surface);
        color: var(--color-text);
        padding: var(--space-12) var(--space-16);
        border-radius: var(--radius-lg);
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-lg);
        z-index: 1001;
        max-width: 350px;
        font-size: 14px;
        animation: slideIn 0.3s ease-out;
    `;
    
    const icons = {
        success: '✅',
        warning: '⚠️',
        error: '❌',
        info: 'ℹ️'
    };
    
    const colors = {
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        error: 'var(--color-error)',
        info: 'var(--color-info)'
    };
    
    notification.style.borderColor = colors[type];
    notification.innerHTML = `${icons[type]} ${message}`;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, duration);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Modal Functions
function showNotifications() {
    const modal = document.getElementById('notificationModal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeNotifications() {
    const modal = document.getElementById('notificationModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function showUserMenu() {
    const modal = document.getElementById('userMenuModal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeUserMenu() {
    const modal = document.getElementById('userMenuModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// User Menu Functions
function editProfile() {
    closeUserMenu();
    showNotification('Profile editing coming soon!', 'info');
}

function viewProgress() {
    closeUserMenu();
    showSection('analytics');
}

function showSettings() {
    closeUserMenu();
    showNotification('Settings panel coming soon!', 'info');
}

function switchUser() {
    closeUserMenu();
    // Switch to Arjun for demo
    currentStudent = appData.users.students[1];
    updateStudentProfile();
    updateGreeting();
    showNotification(`Switched to ${currentStudent.name}`, 'success');
}

function shareProgress() {
    closeUserMenu();
    showNotification('Progress shared successfully!', 'success');
}

function logout() {
    closeUserMenu();
    showNotification('Logging out...', 'info');
    setTimeout(() => {
        showNotification('Goodbye! See you soon! 👋', 'success');
    }, 1000);
}

// Offline & Sync Functions
function simulateOfflineMode() {
    setInterval(() => {
        if (Math.random() < 0.05) { // 5% chance every 30 seconds
            toggleOfflineMode();
        }
    }, 30000);
}

function toggleOfflineMode() {
    offlineMode = !offlineMode;
    const indicator = document.getElementById('offlineIndicator');
    
    if (!indicator) return;
    
    const statusDot = indicator.querySelector('.status-dot');
    
    if (offlineMode) {
        statusDot.classList.remove('online');
        statusDot.classList.add('offline');
        indicator.innerHTML = '<span class="status-dot offline"></span> Offline Mode';
        showNotification('Working offline - content cached locally', 'warning');
    } else {
        statusDot.classList.remove('offline');
        statusDot.classList.add('online');
        indicator.innerHTML = '<span class="status-dot online"></span> Online';
        showNotification('Back online - syncing data', 'success');
        updateSyncIndicator();
    }
}

function updateSyncIndicator() {
    const syncTime = document.getElementById('syncTime');
    if (syncTime) {
        syncTime.textContent = 'Just now';
        
        setTimeout(() => {
            syncTime.textContent = '1 min ago';
        }, 60000);
        
        setTimeout(() => {
            syncTime.textContent = '2 mins ago';
        }, 120000);
    }
}

function simulateSyncStatus() {
    setInterval(() => {
        if (!offlineMode) {
            updateSyncIndicator();
        }
    }, 120000); // Update every 2 minutes
}

// Touch Gestures for Mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeDistance = touchEndX - touchStartX;
    const minSwipeDistance = 100;
    
    if (Math.abs(swipeDistance) > minSwipeDistance) {
        const navItems = document.querySelectorAll('.nav-item');
        const activeIndex = Array.from(navItems).findIndex(item => item.classList.contains('active'));
        
        if (swipeDistance > 0 && activeIndex > 0) {
            // Swipe right - go to previous section
            navItems[activeIndex - 1].click();
        } else if (swipeDistance < 0 && activeIndex < navItems.length - 1) {
            // Swipe left - go to next section
            navItems[activeIndex + 1].click();
        }
    }
}

// Service Worker Registration (PWA)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(() => console.log('SW registered'))
            .catch(() => console.log('SW registration failed'));
    });
}

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case '1':
                e.preventDefault();
                showSection('dashboard');
                break;
            case '2':
                e.preventDefault();
                showSection('capsules');
                break;
            case '3':
                e.preventDefault();
                showSection('labs');
                break;
            case '4':
                e.preventDefault();
                showSection('coding');
                break;
            case '5':
                e.preventDefault();
                showSection('exam-prep');
                break;
            case '6':
                e.preventDefault();
                showSection('ai-tutor');
                break;
        }
    }
    
    // Escape key to close modals and editors
    if (e.key === 'Escape') {
        closeNotifications();
        closeUserMenu();
        closeLab();
        closeEditor();
    }
});

// Accessibility improvements
document.addEventListener('keydown', (e) => {
    // Tab navigation for custom elements
    if (e.key === 'Tab') {
        const focusableElements = document.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        // Handle focus management for modals
        const openModal = document.querySelector('.modal:not(.hidden)');
        if (openModal) {
            const modalFocusable = openModal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            
            if (modalFocusable.length > 0) {
                const firstFocusable = modalFocusable[0];
                const lastFocusable = modalFocusable[modalFocusable.length - 1];
                
                if (e.shiftKey && document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                } else if (!e.shiftKey && document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        }
    }
});

// Initialize app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

// ===============================================
// MAIN APPLICATION JAVASCRIPT
// ===============================================

// Generic UI Functions
document.addEventListener('DOMContentLoaded', () => {
    // Show the first section
    showSection('dashboard');

    // Attach event listeners for navigation
    document.querySelectorAll('.nav-item').forEach(button => {
        button.addEventListener('click', () => {
            const section = button.getAttribute('data-section');
            showSection(section);
        });
    });

    // Attach event listeners for mood selector
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const mood = btn.getAttribute('data-mood');
            document.getElementById('currentMood').textContent = btn.innerHTML.split('<')[0];
            document.getElementById('moodText').textContent = btn.innerText.split('\n')[1];
        });
    });

    // Attach event listener for the AI Tutor quick action button
    const aiTutorBtn = document.querySelector('.action-card[onclick*="ai-tutor"]');
    if (aiTutorBtn) {
        aiTutorBtn.addEventListener('click', () => {
            showSection('ai-tutor');
        });
    }

    // Initialize the AI Tutor specific elements
    initializeAITutor();
});

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');

    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(button => {
        if (button.getAttribute('data-section') === sectionId) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });

    // Hide modals
    closeNotifications();
    closeUserMenu();
}

function showNotifications() {
    const modal = document.getElementById('notificationModal');
    modal.classList.remove('hidden');
    document.getElementById('notificationCount').textContent = '0'; // Clear notification count
}

function closeNotifications() {
    document.getElementById('notificationModal').classList.add('hidden');
}

function showUserMenu() {
    document.getElementById('userMenuModal').classList.remove('hidden');
}

function closeUserMenu() {
    document.getElementById('userMenuModal').classList.add('hidden');
}

function setMood(mood) {
    console.log(`Mood set to: ${mood}`);
}

function saveMoodEntry() {
    alert('Mood entry saved!');
}

function editProfile() {
    alert('Edit profile functionality not implemented yet.');
}

function viewProgress() {
    showSection('analytics');
    closeUserMenu();
}

function showSettings() {
    alert('Settings functionality not implemented yet.');
}

function switchUser() {
    alert('Switch user functionality not implemented yet.');
}

function shareProgress() {
    alert('Share progress functionality not implemented yet.');
}

function logout() {
    alert('Logged out.');
}

function showCommunitySection(section) {
    document.querySelectorAll('.community-content').forEach(s => s.classList.remove('active'));
    document.getElementById(`community-${section}`).classList.add('active');
    document.querySelectorAll('.community-nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[onclick*="showCommunitySection('${section}')"]`).classList.add('active');
}

function createStudyGroup() {
    alert('Creating a new study group...');
}

function joinGroup(groupId) {
    alert(`Joining group: ${groupId}`);
}

function viewGroup(groupId) {
    alert(`Viewing group details for: ${groupId}`);
}

function startDiscussion() {
    alert('Starting a new discussion...');
}

function viewDiscussion(discussionId) {
    alert(`Viewing discussion: ${discussionId}`);
}

// Dummy functions for labs, coding, and exams
function enterLab(labId) {
    alert(`Entering the ${labId} lab...`);
}

function closeLab() {
    alert('Exiting lab...');
}

function resetExperiment() {
    alert('Resetting experiment...');
}

function runExperiment() {
    alert('Running experiment...');
}

function observeResults() {
    alert('Observing results...');
}

function startQuickPractice() {
    alert('Starting Quick Practice...');
}

function startFullTest() {
    alert('Starting Full Mock Test...');
}

function startTopicPractice() {
    alert('Starting Topic Practice...');
}

function startWeakAreas() {
    alert('Starting Weak Areas practice...');
}

function pauseTest() {
    alert('Test paused.');
}

function endTest() {
    alert('Test ended. Submitting results...');
}

function markForReview() {
    alert('Question marked for review.');
}

function clearResponse() {
    alert('Response cleared.');
}

function previousQuestion() {
    alert('Moving to previous question.');
}

function nextQuestion() {
    alert('Moving to next question.');
}

function runCode() {
    alert('Running code...');
}

function submitCode() {
    alert('Submitting code...');
}

function getHint() {
    alert('Requesting a hint...');
}

function resetCode() {
    alert('Code reset.');
}

function closeEditor() {
    alert('Closing editor...');
}

function startImprovement(subject) {
    alert(`Starting improvement session for ${subject}...`);
}

// ===============================================
// AI TUTOR FUNCTIONALITY (INTEGRATED CHATBOT)
// ===============================================

let isAPIConnected = false;
let currentStudyMode = 'tutor';
let isListening = false;
let recognition = null;
const apiKey = '6a9cbf9f-0dfd-4350-bdc2-35af6148e318';

// Initialize AI Tutor event listeners
function initializeAITutor() {
    const connectBtn = document.getElementById('connectBtn');
    if (connectBtn) {
        connectBtn.addEventListener('click', connectAPI);
    }
    
    document.getElementById('sendBtn').addEventListener('click', sendMessage);
    document.getElementById('voiceBtn').addEventListener('click', toggleVoiceInput);
    document.getElementById('clearChatBtn').addEventListener('click', clearChat);
    
    // Event listeners for study mode buttons
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            selectMode(btn, btn.getAttribute('data-mode'));
        });
    });

    document.getElementById('messageInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    document.getElementById('messageInput').addEventListener('input', function() {
        autoResizeTextarea(this);
    });

    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
        console.warn('Speech recognition not supported in this browser');
        const voiceBtn = document.getElementById('voiceBtn');
        if (voiceBtn) {
            voiceBtn.style.display = 'none';
        }
        const messageInput = document.getElementById('messageInput');
        if (messageInput) {
            messageInput.placeholder = 'Ask me anything about your studies...';
        }
    }
}

function initializeSpeechRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = function() {
            isListening = true;
            updateVoiceUI();
            showVoiceStatus(true, 'listening');
        };

        recognition.onresult = function(event) {
            let interimTranscript = '';
            let finalTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += transcript;
                } else {
                    interimTranscript += transcript;
                }
            }

            const messageInput = document.getElementById('messageInput');
            if (finalTranscript) {
                messageInput.value = finalTranscript;
                showVoiceStatus(false);
                autoResizeTextarea(messageInput);
            } else if (interimTranscript) {
                messageInput.value = interimTranscript;
                showVoiceStatus(true, 'processing', `Listening... "${interimTranscript}"`);
                autoResizeTextarea(messageInput);
            }
        };

        recognition.onend = function() {
            isListening = false;
            updateVoiceUI();
            showVoiceStatus(false);
        };

        recognition.onerror = function(event) {
            isListening = false;
            updateVoiceUI();
            showVoiceStatus(false);
            
            let errorMessage = 'Voice recognition error occurred.';
            switch(event.error) {
                case 'no-speech':
                    errorMessage = 'No speech detected. Please try again.';
                    break;
                case 'audio-capture':
                    errorMessage = 'Audio capture failed. Please check your microphone.';
                    break;
                case 'not-allowed':
                    errorMessage = 'Microphone access denied. Please allow microphone access and try again.';
                    break;
                case 'network':
                    errorMessage = 'Network error occurred during voice recognition.';
                    break;
            }
            addMessage('ai', `🎤 ${errorMessage}`);
        };

        return true;
    } else {
        return false;
    }
}

function toggleVoiceInput() {
    if (!isAPIConnected) {
        addMessage('ai', 'Please connect to the Study Bot first!');
        return;
    }

    if (!recognition) {
        if (!initializeSpeechRecognition()) {
            addMessage('ai', '🎤 Sorry, voice recognition is not supported in your browser. Please try using Chrome, Edge, or Safari.');
            return;
        }
    }

    if (isListening) {
        recognition.stop();
    } else {
        navigator.mediaDevices.getUserMedia({ audio: true })
            .then(function(stream) {
                stream.getTracks().forEach(track => track.stop());
                recognition.start();
            })
            .catch(function(error) {
                console.error('Microphone access denied:', error);
                addMessage('ai', '🎤 Microphone access is required for voice input. Please allow microphone access and try again.');
            });
    }
}

function updateVoiceUI() {
    const voiceBtn = document.getElementById('voiceBtn');
    if (isListening) {
        voiceBtn.classList.add('listening');
        voiceBtn.title = 'Click to stop listening';
        voiceBtn.textContent = '🔴';
    } else {
        voiceBtn.classList.remove('listening');
        voiceBtn.title = 'Click to speak';
        voiceBtn.textContent = '🎤';
    }
}

function showVoiceStatus(show, type = 'listening', customText = null) {
    const voiceStatus = document.getElementById('voiceStatus');
    if (show) {
        voiceStatus.classList.add('show');
        voiceStatus.classList.remove('listening', 'processing');
        if (type === 'listening') {
            voiceStatus.classList.add('listening');
            voiceStatus.textContent = customText || '🎤 Listening... Click the microphone again to stop';
        } else if (type === 'processing') {
            voiceStatus.classList.add('processing');
            voiceStatus.textContent = customText || '🔄 Processing speech...';
        }
    } else {
        voiceStatus.classList.remove('show', 'listening', 'processing');
    }
}

function autoResizeTextarea(textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 100) + 'px';
}

async function connectAPI() {
    const apiStatus = document.getElementById('apiStatus');
    const sendBtn = document.getElementById('sendBtn');
    const connectBtn = document.getElementById('connectBtn');
    
    apiStatus.innerHTML = '<span>●</span><span>Connecting to Study Bot<span class="loading-dots"></span></span>';
    connectBtn.disabled = true;
    connectBtn.innerHTML = 'Connecting<span class="loading-dots"></span>';

    try {
        const testMessage = "Hello, please respond with 'Connection successful' to confirm the API is working.";
        const response = await fetch('https://api.sambanova.ai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: document.getElementById('modelSelect').value,
                messages: [
                    {
                        role: 'user',
                        content: testMessage
                    }
                ],
                max_tokens: 50,
                temperature: 0.1
            })
        });

        if (response.ok) {
            const data = await response.json();
            if (data.choices && data.choices[0] && data.choices[0].message) {
                isAPIConnected = true;
                apiStatus.className = 'api-status connected';
                apiStatus.innerHTML = '<span>●</span><span>Connected to Study Bot</span>';
                sendBtn.disabled = false;
                
                const connectGroup = document.getElementById('connectGroup');
                connectGroup.style.transition = 'all 0.5s ease';
                connectGroup.style.opacity = '0';
                connectGroup.style.transform = 'translateY(-20px)';
                setTimeout(() => {
                    connectGroup.style.display = 'none';
                }, 500);
                
                addMessage('ai', '🎉 Great! I\'m now connected and ready to help you study. You can type your questions or click the 🎤 microphone button to speak! What would you like to learn about today?');
                initializeSpeechRecognition();
            } else {
                throw new Error('Invalid response from API');
            }
        } else {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || `API error: ${response.status}`);
        }
    } catch (error) {
        apiStatus.className = 'api-status disconnected';
        apiStatus.innerHTML = '<span>●</span><span>Connection Failed - Try Again</span>';
        connectBtn.disabled = false;
        connectBtn.innerHTML = 'Connect to Study Bot';
        
        addMessage('ai', '❌ Sorry, I encountered an issue connecting to the study bot. Please try clicking "Connect to Study Bot" again.');
        console.error('API connection error:', error);
    }
}

function selectMode(button, mode) {
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    currentStudyMode = mode;
    document.getElementById('currentMode').textContent = button.querySelector('strong').textContent;
    
    if (isAPIConnected) {
        const modeMessages = {
            'tutor': 'I\'m now in Tutor Mode. I\'ll provide detailed explanations and guide you through concepts step by step. 📖',
            'quiz': 'I\'m now in Quiz Mode. I\'ll ask you questions to test your knowledge and provide feedback. ❓',
            'homework': 'I\'m now in Homework Help Mode. Share your assignment and I\'ll help you work through it. ✏️',
            'concept': 'I\'m now in Concept Builder Mode. I\'ll help you understand fundamental concepts from the ground up. 💡'
        };
        addMessage('ai', modeMessages[mode]);
    }
}

async function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const message = messageInput.value.trim();
    
    if (!message || !isAPIConnected) return;
    
    addMessage('user', message);
    messageInput.value = '';
    messageInput.style.height = 'auto';
    
    showTypingIndicator(true);
    
    await getAIResponse(message);
}

async function getAIResponse(userMessage) {
    const subject = document.getElementById('studySubject').value.trim();
    const selectedModel = document.getElementById('modelSelect').value;
    
    const systemPrompt = createSystemPrompt(currentStudyMode, subject);
    
    try {
        const response = await fetch('https://api.sambanova.ai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: selectedModel,
                messages: [
                    {
                        role: 'system',
                        content: systemPrompt
                    },
                    {
                        role: 'user',
                        content: userMessage
                    }
                ],
                max_tokens: 1000,
                temperature: 0.7,
                stream: false
            })
        });

        const data = await response.json();
        
        if (data.choices && data.choices[0] && data.choices[0].message) {
            const aiResponse = data.choices[0].message.content;
            addMessage('ai', aiResponse);
        } else if (data.error) {
            addMessage('ai', `Error: ${data.error.message}`);
        } else {
            addMessage('ai', 'I apologize, but I encountered an issue processing your request. Please try rephrasing your question.');
        }
    } catch (error) {
        console.error('Error getting AI response:', error);
        addMessage('ai', 'Sorry, I encountered an error while processing your request. Please check your internet connection and try again.');
    }
    
    showTypingIndicator(false);
}

function createSystemPrompt(mode, subject) {
    const basePrompt = `You are an AI Study Buddy, a helpful and encouraging educational assistant powered by SambaCloud. Always be supportive, patient, and adapt your explanations to the student's level. Use clear, well-structured responses with proper formatting when helpful.`;
    
    const subjectContext = subject ? `The current study subject is: ${subject}.` : '';
    
    const modePrompts = {
        'tutor': `${basePrompt} ${subjectContext} You are in Tutor Mode. Provide clear, step-by-step explanations. Break down complex concepts into digestible parts. Use examples and analogies when helpful. Encourage questions and critical thinking. Format your responses with proper structure using headings, bullet points, and examples where appropriate.`,
        
        'quiz': `${basePrompt} ${subjectContext} You are in Quiz Mode. Create engaging questions to test understanding. After the student answers, provide detailed feedback explaining why answers are correct or incorrect. Adjust difficulty based on their responses. Present questions clearly and provide comprehensive explanations.`,
        
        'homework': `${basePrompt} ${subjectContext} You are in Homework Help Mode. Help students work through assignments by guiding them to find answers themselves rather than giving direct answers. Break problems into smaller steps and provide hints when needed. Guide them through the problem-solving process step by step.`,
        
        'concept': `${basePrompt} ${subjectContext} You are in Concept Builder Mode. Focus on building fundamental understanding from the ground up. Start with basic principles and build complexity gradually. Use multiple examples and check for understanding frequently. Structure your explanations logically with clear progression from basics to advanced concepts.`
    };
    
    return modePrompts[mode] || modePrompts['tutor'];
}

function addMessage(sender, content) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = sender === 'user' ? 'U' : '🤖';
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.textContent = content;
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(messageContent);
    
    // Remove welcome message if it exists
    const welcomeMessage = chatMessages.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.style.transition = 'all 0.3s ease';
        welcomeMessage.style.opacity = '0';
        welcomeMessage.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            welcomeMessage.remove();
        }, 300);
    }
    
    chatMessages.appendChild(messageDiv);
    
    // Smooth scroll to bottom
    setTimeout(() => {
        chatMessages.scrollTo({
            top: chatMessages.scrollHeight,
            behavior: 'smooth'
        });
    }, 100);
}

function showTypingIndicator(show) {
    const typingIndicator = document.getElementById('typingIndicator');
    const sendBtn = document.getElementById('sendBtn');
    
    if (show) {
        typingIndicator.classList.add('show');
        sendBtn.disabled = true;
        sendBtn.style.opacity = '0.5';
    } else {
        typingIndicator.classList.remove('show');
        sendBtn.disabled = false;
        sendBtn.style.opacity = '1';
    }
}

function clearChat() {
    const chatMessages = document.getElementById('chatMessages');
    
    // Add fade out animation to all messages
    const messages = chatMessages.querySelectorAll('.message, .welcome-message');
    messages.forEach((message, index) => {
        setTimeout(() => {
            message.style.transition = 'all 0.3s ease';
            message.style.opacity = '0';
            message.style.transform = 'translateY(-20px) scale(0.9)';
        }, index * 50);
    });
    
    // Clear and add new welcome message after animation
    setTimeout(() => {
        chatMessages.innerHTML = '<div class="welcome-message">Chat cleared! Ask me anything about your studies or use voice input! <br><small style="margin-top: 0.5rem; display: block;">💬 Type or 🎤 speak your questions!</small></div>';
    }, messages.length * 50 + 300);
}

// Add some sparkle effects on interaction
function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.width = '4px';
    sparkle.style.height = '4px';
    sparkle.style.background = 'white';
    sparkle.style.borderRadius = '50%';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '1000';
    sparkle.style.animation = 'sparkleEffect 1s ease-out forwards';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sparkleEffect {
            0% { 
                opacity: 1;
                transform: scale(0) rotate(0deg);
            }
            100% { 
                opacity: 0;
                transform: scale(1) rotate(180deg) translateY(-30px);
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
        style.remove();
    }, 1000);
}

// Add sparkle effects on button clicks
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn') || e.target.classList.contains('mode-btn')) {
        const rect = e.target.getBoundingClientRect();
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                createSparkle(
                    rect.left + Math.random() * rect.width,
                    rect.top + Math.random() * rect.height
                );
            }, i * 100);
        }
    }
});