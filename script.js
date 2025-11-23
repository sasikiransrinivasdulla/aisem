// AI Subject Data Structure
const aiData = {
    units: [
        {
            id: 1,
            title: "UNIT I: Introduction",
            pdfFileName: "unit1.pdf", // Place your PDF in pdfs folder with this exact name
            topics: [
                { name: "AI Problems", important: true },
                { name: "Foundation of AI", important: true },
                { name: "History of AI", important: false },
                { name: "Intelligent Agents", important: true },
                { name: "Agents and Environments", important: false },
                { name: "Concept of Rationality", important: true },
                { name: "Nature of Environments", important: false },
                { name: "Structure of Agents", important: true },
                { name: "Problem Solving Agents", important: true },
                { name: "Problem Formulation", important: true }
            ]
        },
        {
            id: 2,
            title: "UNIT II: Searching",
            pdfFileName: "unit2.pdf", // Place your PDF in pdfs folder with this exact name
            topics: [
                { name: "Searching for Solutions", important: false },
                { name: "Uniformed Search Strategies", important: true },
                { name: "Breadth First Search", important: true },
                { name: "Depth First Search", important: true },
                { name: "Heuristic Search", important: true },
                { name: "Hill Climbing", important: false },
                { name: "A* Algorithm", important: true },
                { name: "AO* Algorithm", important: true },
                { name: "Problem Reduction", important: false },
                { name: "Game Playing - Adversarial Search", important: true },
                { name: "Mini-max Algorithm", important: true },
                { name: "Optimal Decisions in Multiplayer Games", important: false },
                { name: "Alpha-Beta Pruning", important: true },
                { name: "Evaluation Functions", important: false }
            ]
        },
        {
            id: 3,
            title: "UNIT III: Knowledge Representation",
            pdfFileName: "unit3.pdf", // Place your PDF in pdfs folder with this exact name
            topics: [
                { name: "Knowledge Representation Issues", important: true },
                { name: "Predicate Logic", important: true },
                { name: "Logic Programming", important: false },
                { name: "Semantic Nets", important: true },
                { name: "Frames and Inheritance", important: true },
                { name: "Constraint Propagation", important: false },
                { name: "Representing Knowledge using Rules", important: true },
                { name: "Rules Based Deduction Systems", important: false },
                { name: "Reasoning under Uncertainty", important: true },
                { name: "Review of Probability", important: false },
                { name: "Bayes' Probabilistic Inferences", important: true },
                { name: "Dempster-Shafer Theory", important: true }
            ]
        },
        {
            id: 4,
            title: "UNIT IV: Logic Concepts",
            pdfFileName: "unit4.pdf", // Place your PDF in pdfs folder with this exact name
            topics: [
                { name: "First Order Logic", important: true },
                { name: "Inference in First Order Logic", important: true },
                { name: "Propositional vs First Order Inference", important: true },
                { name: "Unification & Lifts", important: true },
                { name: "Forward Chaining", important: true },
                { name: "Backward Chaining", important: true },
                { name: "Resolution", important: true },
                { name: "Learning from Observation", important: false },
                { name: "Inductive Learning", important: true },
                { name: "Decision Trees", important: true },
                { name: "Explanation Based Learning", important: false },
                { name: "Statistical Learning Methods", important: true },
                { name: "Reinforcement Learning", important: true }
            ]
        },
        {
            id: 5,
            title: "UNIT V: Expert Systems",
            pdfFileName: "unit5.pdf", // Place your PDF in pdfs folder with this exact name
            topics: [
                { name: "Architecture of Expert Systems", important: true },
                { name: "Roles of Expert Systems", important: true },
                { name: "Knowledge Acquisition", important: true },
                { name: "Meta Knowledge", important: false },
                { name: "Heuristics", important: false },
                { name: "MYCIN Expert System", important: true },
                { name: "DART Expert System", important: false },
                { name: "XCON Expert System", important: false },
                { name: "Expert Systems Shells", important: false },
                { name: "Model Context Protocol (MCP)", important: true },
                { name: "Agent-to-Agent Protocol (A2A)", important: true },
                { name: "Inter-agent Protocol", important: false },
                { name: "Agent Communication Protocol (ACP)", important: true }
            ]
        }
    ]
};

// Storage Keys
const STORAGE_KEYS = {
    PROGRESS: 'ai_subject_progress',
    THEME: 'ai_subject_theme'
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
});

function initializeApp() {
    loadTheme();
    loadProgress();
    renderUnits();
    setupEventListeners();
    updateOverallProgress();
}

// Theme Management
function loadTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem(STORAGE_KEYS.THEME, newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle i');
    icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// Progress Management
function loadProgress() {
    const savedProgress = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    if (savedProgress) {
        return JSON.parse(savedProgress);
    }
    return {};
}

function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
}

function getTopicKey(unitId, topicIndex) {
    return `unit${unitId}_topic${topicIndex}`;
}

function isTopicCompleted(unitId, topicIndex) {
    const progress = loadProgress();
    return progress[getTopicKey(unitId, topicIndex)] || false;
}

function toggleTopicCompletion(unitId, topicIndex) {
    const progress = loadProgress();
    const key = getTopicKey(unitId, topicIndex);
    progress[key] = !progress[key];
    saveProgress(progress);
    updateOverallProgress();
    updateUnitProgress(unitId);
}

function updateOverallProgress() {
    const progress = loadProgress();
    const totalTopics = aiData.units.reduce((sum, unit) => sum + unit.topics.length, 0);
    const completedTopics = Object.values(progress).filter(v => v).length;
    const percentage = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

    document.querySelector('.progress-bar').style.width = `${percentage}%`;
    document.querySelector('.progress-percentage').textContent = `${percentage}%`;
}

function getCompletedTopicsCount(unitId) {
    const unit = aiData.units.find(u => u.id === unitId);
    let completedTopics = 0;

    unit.topics.forEach((topic, index) => {
        if (isTopicCompleted(unitId, index)) {
            completedTopics++;
        }
    });

    return completedTopics;
}

function updateUnitProgress(unitId) {
    const unit = aiData.units.find(u => u.id === unitId);
    const totalTopics = unit.topics.length;
    const completedTopics = getCompletedTopicsCount(unitId);

    const counter = document.querySelector(`#unit${unitId}-counter`);
    if (counter) {
        counter.textContent = `${completedTopics}/${totalTopics}`;
    }
}

// Render Units
function renderUnits() {
    const container = document.getElementById('unitsContainer');
    container.innerHTML = '';

    aiData.units.forEach(unit => {
        const unitCard = createUnitCard(unit);
        container.appendChild(unitCard);
        updateUnitProgress(unit.id);
    });
}

function createUnitCard(unit) {
    const card = document.createElement('div');
    card.className = 'unit-card';
    card.id = `unit${unit.id}`;

    const completedCount = getCompletedTopicsCount(unit.id);
    const totalCount = unit.topics.length;

    const header = document.createElement('div');
    header.className = 'unit-header';
    header.innerHTML = `
        <div class="unit-title">${unit.title}</div>
        <div class="unit-actions">
            <span class="unit-topics-counter" id="unit${unit.id}-counter">${completedCount}/${totalCount}</span>
            <button class="pdf-btn" onclick="openPDF('${unit.pdfFileName}')">
                <i class="fas fa-file-pdf"></i> PDF
            </button>
            <i class="fas fa-chevron-down collapse-icon"></i>
        </div>
    `;

    const content = document.createElement('div');
    content.className = 'unit-content';

    const topicsList = document.createElement('ul');
    topicsList.className = 'topics-list';

    unit.topics.forEach((topic, index) => {
        const topicItem = createTopicItem(unit.id, topic, index);
        topicsList.appendChild(topicItem);
    });

    content.appendChild(topicsList);
    card.appendChild(header);
    card.appendChild(content);

    header.addEventListener('click', (e) => {
        if (!e.target.closest('.pdf-btn')) {
            toggleUnit(header, content);
        }
    });

    return card;
}

function createTopicItem(unitId, topic, index) {
    const li = document.createElement('li');
    li.className = `topic-item ${topic.important ? 'important' : ''}`;

    const isCompleted = isTopicCompleted(unitId, index);

    li.innerHTML = `
        <div class="topic-name">
            ${topic.important ? '<i class="fas fa-star star-icon"></i>' : ''}
            <span>${topic.name}</span>
        </div>
        <div class="topic-actions">
            <button class="yt-btn" data-unit-id="${unitId}" data-topic-name="${topic.name}">
                <i class="fab fa-youtube"></i>
            </button>
            <div class="checkbox-wrapper">
                <input type="checkbox" class="topic-checkbox" 
                    ${isCompleted ? 'checked' : ''}
                    onchange="handleTopicCheck(${unitId}, ${index})">
            </div>
        </div>
    `;

    // Add event listener for YouTube button
    const ytBtn = li.querySelector('.yt-btn');
    ytBtn.addEventListener('click', function () {
        searchYouTube(unitId, topic.name);
    });

    return li;
}

function toggleUnit(header, content) {
    header.classList.toggle('active');
    content.classList.toggle('show');
}

// YouTube Search
function searchYouTube(unitId, topicName) {
    const unit = aiData.units.find(u => u.id === unitId);
    const searchQuery = `Artificial Intelligence ${unit.title.split(':')[0]} ${topicName}`;
    const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`;
    window.open(youtubeUrl, '_blank');
}

// Topic Checkbox Handler
function handleTopicCheck(unitId, topicIndex) {
    toggleTopicCompletion(unitId, topicIndex);
}

// PDF Viewer
function openPDF(fileName) {
    const pdfPath = `pdfs/${fileName}`;
    const pdfViewer = document.getElementById('pdfViewer');
    pdfViewer.src = pdfPath;

    const modal = new bootstrap.Modal(document.getElementById('pdfModal'));
    modal.show();
}

// Bottom Navigation
function setupEventListeners() {
    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Bottom navigation
    document.querySelectorAll('.bottom-nav .nav-item').forEach(item => {
        item.addEventListener('click', function (e) {
            const page = this.getAttribute('data-page');
            if (page) {
                e.preventDefault();
                navigateToPage(page);

                // Update active state
                document.querySelectorAll('.bottom-nav .nav-item').forEach(nav => {
                    nav.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
}

function navigateToPage(page) {
    const container = document.getElementById('unitsContainer');

    switch (page) {
        case 'home':
            container.innerHTML = '';
            renderUnits();
            break;
        case 'questions':
            renderQuestionsPage();
            break;
        case 'materials':
            renderMaterialsPage();
            break;
        case 'models':
            renderModelsPage();
            break;
    }
}

function renderQuestionsPage() {
    const container = document.getElementById('unitsContainer');
    container.innerHTML = `
        <div class="materials-grid">
            <div class="material-card">
                <div class="material-title">
                    <i class="fas fa-question-circle"></i> Question Bank
                </div>
                <p style="font-size: 14px; margin-bottom: 15px; color: var(--text-color);">
                    Complete question bank for all units
                </p>
                <button class="material-btn" onclick="openPDF('question_bank.pdf')">
                    <i class="fas fa-file-pdf"></i> View Question Bank
                </button>
            </div>
        </div>
    `;
}

function renderMaterialsPage() {
    const container = document.getElementById('unitsContainer');
    const materialsHTML = aiData.units.map(unit => `
        <div class="material-card">
            <div class="material-title">
                <i class="fas fa-book"></i> ${unit.title}
            </div>
            <button class="material-btn" onclick="window.open('pdfs/${unit.pdfFileName}', '_blank')">
                <i class="fas fa-external-link-alt"></i> Open Material
            </button>
        </div>
    `).join('');

    container.innerHTML = `
        <div class="materials-grid">
            ${materialsHTML}
        </div>
    `;
}

function renderModelsPage() {
    const container = document.getElementById('unitsContainer');
    container.innerHTML = `
        <div class="materials-grid">
            <div class="material-card">
                <div class="material-title">
                    <i class="fas fa-file-alt"></i> Model Paper 1
                </div>
                <button class="material-btn" onclick="openPDF('model_paper_1.pdf')">
                    <i class="fas fa-file-pdf"></i> View Model Paper 1
                </button>
            </div>
            <div class="material-card">
                <div class="material-title">
                    <i class="fas fa-file-alt"></i> Model Paper 2
                </div>
                <button class="material-btn" onclick="openPDF('model_paper_2.pdf')">
                    <i class="fas fa-file-pdf"></i> View Model Paper 2
                </button>
            </div>
        </div>
    `;
}
