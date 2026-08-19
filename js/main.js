// EduPath AI - Shared Logic, Theme Toggle, Navbar & EduBot Chatbot

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Dark Theme
    initTheme();

    // 2. Inject Shared Navbar if element exists
    injectNavbar();

    // 3. Inject EduBot Chatbot
    injectEduBot();

    // 4. Run page-specific session guards
    runSessionGuard();
});

/* ==========================================================================
   Theme Management (Light / Dark Mode)
   ========================================================================== */
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeToggleIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeToggleIcon(newTheme);
}

function updateThemeToggleIcon(theme) {
    const toggleBtnIcon = document.getElementById('theme-toggle-icon');
    if (toggleBtnIcon) {
        if (theme === 'dark') {
            toggleBtnIcon.className = 'fas fa-sun text-warning';
        } else {
            toggleBtnIcon.className = 'fas fa-moon text-primary';
        }
    }
}

/* ==========================================================================
   Navigation Bar Injection
   ========================================================================== */
function injectNavbar() {
    const navPlaceholder = document.getElementById('navbar-placeholder');
    if (!navPlaceholder) return;

    const currentUser = window.DataStore.getCurrentUser();
    const currentPage = window.location.pathname.split('/').pop();

    let authLinks = '';
    if (currentUser) {
        authLinks = `
            <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle d-flex align-items-center text-primary fw-semibold" href="#" id="profileDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <div class="avatar-circle me-2 bg-gradient-primary text-white d-flex align-items-center justify-content-center" style="width: 32px; height: 32px; border-radius: 50%; font-size: 0.85rem;">
                        ${currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </div>
                    <span>${currentUser.name.split(' ')[0]}</span>
                </a>
                <ul class="dropdown-menu dropdown-menu-end glass-card border border-light" aria-labelledby="profileDropdown">
                    <li><a class="dropdown-item" href="dashboard.html"><i class="fas fa-chart-line me-2 text-primary"></i>Dashboard</a></li>
                    <li><a class="dropdown-item" href="assessment.html"><i class="fas fa-clipboard-list me-2 text-success"></i>Take Assessment</a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a class="dropdown-item text-danger" href="#" onclick="window.DataStore.logout()"><i class="fas fa-sign-out-alt me-2"></i>Logout</a></li>
                </ul>
            </li>
        `;
    } else {
        if (currentPage !== 'login.html' && currentPage !== 'register.html') {
            authLinks = `
                <li class="nav-item">
                    <a class="btn btn-outline-custom me-2" href="login.html">Login</a>
                </li>
                <li class="nav-item">
                    <a class="btn btn-gradient text-white" href="register.html">Register</a>
                </li>
            `;
        }
    }

    // Determine active class
    const isActive = (page) => currentPage === page ? 'active fw-bold border-bottom border-primary border-2' : '';

    const navbarHTML = `
    <nav class="navbar navbar-expand-lg glass-navbar py-3">
        <div class="container">
            <a class="navbar-brand d-flex align-items-center fw-extrabold text-primary display-font fs-3" href="index.html" style="letter-spacing: -0.5px;">
                <i class="fas fa-graduation-cap me-2 text-primary"></i>EduPath <span class="text-purple text-decoration-none">AI</span>
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 gap-2">
                    ${currentUser ? `
                        <li class="nav-item"><a class="nav-link ${isActive('dashboard.html')}" href="dashboard.html">Dashboard</a></li>
                        <li class="nav-item"><a class="nav-link ${isActive('assessment.html')}" href="assessment.html">Assessment</a></li>
                        <li class="nav-item"><a class="nav-link ${isActive('recommendations.html')}" href="recommendations.html">Career recommendations</a></li>
                        <li class="nav-item"><a class="nav-link ${isActive('scholarships.html')}" href="scholarships.html">Scholarships</a></li>
                    ` : `
                        <li class="nav-item"><a class="nav-link ${isActive('index.html') || isActive('')}" href="index.html">Home</a></li>
                    `}
                    <li class="nav-item"><a class="nav-link ${isActive('admin.html')}" href="admin.html">Admin panel</a></li>
                </ul>
                <ul class="navbar-nav align-items-center gap-3">
                    <li class="nav-item">
                        <button class="btn btn-link nav-link p-2" id="theme-toggle-btn" onclick="toggleTheme()" aria-label="Toggle theme">
                            <i id="theme-toggle-icon" class="fas fa-moon text-primary fs-5"></i>
                        </button>
                    </li>
                    ${authLinks}
                </ul>
            </div>
        </div>
    </nav>
    `;

    navPlaceholder.innerHTML = navbarHTML;
    // Update theme icon after injecting
    const savedTheme = localStorage.getItem('theme') || 'light';
    updateThemeToggleIcon(savedTheme);
}

/* ==========================================================================
   EduBot Floating Chatbot
   ========================================================================== */
function injectEduBot() {
    // Check if chatbot container already exists or if on login/register page
    if (document.getElementById('edubot-container')) return;
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage === 'login.html' || currentPage === 'register.html') return;

    const botHTML = `
    <div id="edubot-container">
        <!-- Chatbot Window -->
        <div id="edubot-window" class="glass-card">
            <div class="chat-header d-flex align-items-center justify-content-between">
                <div class="d-flex align-items-center">
                    <div class="bg-white text-primary rounded-circle d-flex align-items-center justify-content-center me-2" style="width: 32px; height: 32px;">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div>
                        <div class="fw-bold fs-6">EduBot</div>
                        <small style="font-size: 0.7rem; opacity: 0.85;">Online Career Guide</small>
                    </div>
                </div>
                <button type="button" class="btn-close btn-close-white" onclick="toggleChatWindow()" aria-label="Close"></button>
            </div>
            
            <div class="chat-body d-flex flex-column" id="chat-body-messages">
                <div class="chat-message message-bot">
                    Hi! I am <strong>EduBot</strong>, your intelligent career guide. How can I help you today?
                </div>
            </div>
            
            <div class="chat-suggestions">
                <button class="chat-suggest-btn" onclick="askPredefined('What career suits me?')">What career suits me?</button>
                <button class="chat-suggest-btn" onclick="askPredefined('How do I become a Software Developer?')">How do I become a Software Developer?</button>
                <button class="chat-suggest-btn" onclick="askPredefined('What skills should I learn?')">What skills should I learn?</button>
                <button class="chat-suggest-btn" onclick="askPredefined('What is GATE?')">What is GATE?</button>
                <button class="chat-suggest-btn" onclick="askPredefined('What is MBA?')">What is MBA?</button>
            </div>
            
            <div class="chat-footer">
                <input type="text" id="chat-input" class="form-control form-control-custom me-2" placeholder="Ask something..." onkeypress="handleChatKeyPress(event)">
                <button class="btn btn-gradient p-2 d-flex align-items-center justify-content-center" style="width: 42px; height: 42px;" onclick="sendChatMessage()">
                    <i class="fas fa-paper-plane"></i>
                </button>
            </div>
        </div>
        
        <!-- Toggle Button -->
        <button id="edubot-btn" onclick="toggleChatWindow()" aria-label="Chat with EduBot">
            <i class="fas fa-comments"></i>
        </button>
    </div>
    `;

    document.body.insertAdjacentHTML('beforeend', botHTML);
}

function toggleChatWindow() {
    const chatWindow = document.getElementById('edubot-window');
    if (chatWindow) {
        const isVisible = chatWindow.style.display === 'flex';
        chatWindow.style.display = isVisible ? 'none' : 'flex';
        if (!isVisible) {
            document.getElementById('chat-input').focus();
            scrollToBottom();
        }
    }
}

function scrollToBottom() {
    const chatBody = document.getElementById('chat-body-messages');
    if (chatBody) {
        chatBody.scrollTop = chatBody.scrollHeight;
    }
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const query = input.value.trim();
    if (!query) return;

    appendMessage(query, 'user');
    input.value = '';

    // Typing effect simulation
    setTimeout(() => {
        const response = getBotResponse(query);
        appendMessage(response, 'bot');
    }, 450);
}

function askPredefined(question) {
    appendMessage(question, 'user');
    setTimeout(() => {
        const response = getBotResponse(question);
        appendMessage(response, 'bot');
    }, 450);
}

function appendMessage(text, sender) {
    const chatBody = document.getElementById('chat-body-messages');
    if (!chatBody) return;

    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-message message-${sender}`;
    msgDiv.innerHTML = text;
    chatBody.appendChild(msgDiv);
    scrollToBottom();
}

function getBotResponse(query) {
    const q = query.toLowerCase();
    const currentUser = window.DataStore.getCurrentUser();

    if (q.includes('career suits me')) {
        if (!currentUser) {
            return "Please login and take our assessment to discover the best career match for you! <a href='login.html' class='alert-link'>Login here</a>";
        }
        if (currentUser.assessmentResult) {
            const matches = currentUser.assessmentResult.careerMatches;
            let topCareer = "";
            let topScore = 0;
            for (let career in matches) {
                if (matches[career] > topScore) {
                    topScore = matches[career];
                    topCareer = career;
                }
            }
            return `Based on your assessment, your top recommended career path is <strong>${topCareer}</strong> with a match score of <strong>${topScore}%</strong>. You can read the detailed guide in the <a href='recommendations.html'>Career recommendations</a> page.`;
        } else {
            return `I see you haven't taken the career assessment yet. Click here to take the <a href='assessment.html'>20-Question Career Assessment</a>, and I'll recommend the exact career for you!`;
        }
    }
    
    if (q.includes('become a software developer')) {
        return "To become a <strong>Software Developer</strong>, learn core OOP languages (like Java/Python/C++), master Data Structures & Algorithms, study databases (SQL), build full-stack web projects, and practice git version control. Check out the step-by-step path under <a href='recommendations.html'>Recommendations</a>.";
    }

    if (q.includes('skills should i learn') || q.includes('what skills')) {
        if (currentUser && currentUser.skills) {
            return `You've already added <strong>${currentUser.skills.join(', ')}</strong>. I suggest learning some popular skills like **React**, **Node.js**, **Machine Learning**, or **Cloud Computing** to increase your readiness score!`;
        }
        return "Popular technologies hiring now are <strong>Java, Python, React, SQL, Cloud Computing, and Data Science</strong>. Start learning these and tag them in your profile!";
    }

    if (q.includes('gate')) {
        return "The <strong>Graduate Aptitude Test in Engineering (GATE)</strong> is a national-level competitive exam for admission to post-graduate programs (M.Tech/M.E./Ph.D.) in IITs/IISc, or for entry into Public Sector Undertakings (PSUs) like IOCL, NTPC, and ONGC.";
    }

    if (q.includes('mba')) {
        return "An <strong>MBA (Master of Business Administration)</strong> is a great choice if you are aiming for Management roles, Product Management, or Strategy consulting. Entrance exams include CAT, GMAT, and XAT, focusing on quantitative aptitude, logical reasoning, and English.";
    }

    if (q.includes('scholarship')) {
        return "We have listed several government and corporate scholarships (like AICTE Pragati, NSP, Google Women Techmakers). You can search and filter them on the <a href='scholarships.html'>Scholarships Portal</a>.";
    }

    // Default response
    return "I can guide you with career recommendations, scholarships, and academic pathways. Try clicking on one of the suggested questions above, or ask about specific roles like Software Developer, Data Scientist, UPSC, etc.";
}

/* ==========================================================================
   Authentication Guard
   ========================================================================== */
function runSessionGuard() {
    const page = window.location.pathname.split('/').pop();
    const currentUser = window.DataStore.getCurrentUser();

    // Pages that require being LOGGED IN
    const securePages = ['dashboard.html', 'assessment.html', 'recommendations.html', 'scholarships.html'];
    
    if (securePages.includes(page) && !currentUser) {
        alert("Please login first to view this page.");
        window.location.href = 'login.html';
    }
}
