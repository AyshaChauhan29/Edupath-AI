// EduPath AI - Student Dashboard Controller

let careerRadarChart = null;

document.addEventListener('DOMContentLoaded', () => {
    // 1. Fetch current user from DataStore
    const user = window.DataStore.getCurrentUser();
    if (!user) return; // session guard handles redirection

    // 2. Setup user welcome and notifications
    setupDashboardHeader(user);

    // 3. Render KPIs with animated counters
    renderKPIs(user);

    // 4. Initialize Career Analysis Chart (Chart.js)
    initCareerChart(user);

    // 5. Render Dynamic Roadmap checklist
    renderRoadmapChecklist(user);

    // 6. Highlight personalized scholarships
    renderRecommendedScholarships(user);

    // 7. Manage badge shelf unlocks
    renderBadges(user);
});

/* ==========================================================================
   Header Setup
   ========================================================================== */
function setupDashboardHeader(user) {
    const welcomeUser = document.getElementById('welcomeUser');
    const welcomeSubtitle = document.getElementById('welcomeSubtitle');
    const ctaBtn = document.getElementById('assessmentCtaBtn');

    welcomeUser.innerHTML = `Welcome back, <strong>${user.name}</strong>!`;

    if (user.assessmentResult) {
        welcomeSubtitle.innerText = `You have completed the Career Diagnostic Assessment. View your recommended roadmaps below!`;
        ctaBtn.innerHTML = `<i class="fas fa-redo me-2"></i>Retake Quiz`;
    } else {
        welcomeSubtitle.innerText = `To unlock detailed analytics, recommended career paths, and tailored learning paths, please complete our quick assessment!`;
        ctaBtn.innerHTML = `<i class="fas fa-play-circle me-2"></i>Start Assessment`;
    }
}

/* ==========================================================================
   KPI Widget Counters
   ========================================================================== */
function renderKPIs(user) {
    const skillsCount = user.skills ? user.skills.length : 0;
    
    // Determine profile completion percentage
    let profilePercent = 80;
    if (user.assessmentResult) profilePercent = 100;
    user.profileCompletion = profilePercent;
    window.DataStore.setCurrentUser(user);

    // Get values
    const readinessVal = user.assessmentResult ? user.assessmentResult.readinessScore : 0;
    
    // Get match score for selected goal
    let matchVal = 0;
    if (user.assessmentResult && user.assessmentResult.careerMatches) {
        const goal = user.careerGoal;
        // Check if exact match in scores exists
        if (user.assessmentResult.careerMatches[goal]) {
            matchVal = user.assessmentResult.careerMatches[goal];
        } else {
            // Pick highest score or default 75% for custom roles
            matchVal = Math.max(...Object.values(user.assessmentResult.careerMatches));
        }
    }

    // Set subtitles
    const readinessSub = document.getElementById('kpi-readiness-sub');
    const matchSub = document.getElementById('kpi-match-sub');

    if (user.assessmentResult) {
        readinessSub.innerText = "Calculated Readiness Level";
        matchSub.innerText = `For ${user.careerGoal}`;
    } else {
        readinessSub.innerHTML = `<a href="assessment.html" class="text-decoration-underline text-success">Quiz Pending</a>`;
        matchSub.innerHTML = `<a href="assessment.html" class="text-decoration-underline text-purple">Quiz Pending</a>`;
    }

    // Animate
    animateCounter('kpi-profile', 0, profilePercent, 1000);
    animateCounter('kpi-match', 0, matchVal, 1000);
    animateCounter('kpi-readiness', 0, readinessVal, 1000);
    animateCounter('kpi-skills', 0, skillsCount, 1000);
}

function animateCounter(id, start, end, duration) {
    const el = document.getElementById(id);
    if (!el || end === 0) {
        el.innerText = end;
        return;
    }

    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        el.innerText = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

/* ==========================================================================
   Chart.js Fit Analysis
   ========================================================================== */
function initCareerChart(user) {
    const ctx = document.getElementById('careerRadarChart').getContext('2d');
    const chartFeedback = document.getElementById('chartFeedback');

    let careerLabels = ["Software Dev", "AI Engineer", "Data Scientist", "Cyber Security", "Product Manager", "Business Analyst", "UPSC", "SSC CGL"];
    let chartData = [0, 0, 0, 0, 0, 0, 0, 0];
    let isMock = true;

    if (user.assessmentResult && user.assessmentResult.careerMatches) {
        const matches = user.assessmentResult.careerMatches;
        chartData = [
            matches["Software Developer"] || 0,
            matches["AI Engineer"] || 0,
            matches["Data Scientist"] || 0,
            matches["Cyber Security"] || 0,
            matches["Product Manager"] || 0,
            matches["Business Analyst"] || 0,
            matches["UPSC"] || 0,
            matches["SSC CGL"] || 0
        ];
        isMock = false;
        chartFeedback.classList.add('d-none');
    } else {
        // Render lock display overlay
        chartFeedback.classList.remove('d-none');
        // Dummy data background style
        chartData = [75, 45, 60, 50, 65, 55, 30, 40];
    }

    const isDarkMode = document.documentElement.getAttribute('data-theme') === 'dark';
    const gridColor = isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)';
    const textColor = isDarkMode ? '#a1a5b7' : '#5e6278';

    careerRadarChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: careerLabels,
            datasets: [{
                label: isMock ? 'Sample Vectors (Pending Quiz)' : 'Your Profile Fit (%)',
                data: chartData,
                backgroundColor: isMock ? 'rgba(108, 117, 125, 0.1)' : 'rgba(13, 110, 253, 0.15)',
                borderColor: isMock ? 'rgba(108, 117, 125, 0.4)' : '#0d6efd',
                pointBackgroundColor: isMock ? 'rgba(108, 117, 125, 0.8)' : '#6f42c1',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#0d6efd',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: !isMock,
                    labels: {
                        color: textColor,
                        font: { family: 'Inter', size: 12 }
                    }
                }
            },
            scales: {
                r: {
                    angleLines: { color: gridColor },
                    grid: { color: gridColor },
                    pointLabels: {
                        color: textColor,
                        font: { family: 'Outfit', size: 10, weight: '500' }
                    },
                    ticks: {
                        display: false,
                        maxTicksLimit: 5
                    },
                    min: 0,
                    max: 100
                }
            }
        }
    });
}

/* ==========================================================================
   Roadmap Checklist Tracker
   ========================================================================== */
function renderRoadmapChecklist(user) {
    const badge = document.getElementById('targetGoalBadge');
    const container = document.getElementById('roadmapChecklist');

    badge.innerText = user.careerGoal;

    // Fetch corresponding career template from central data
    let roadmapSteps = [];
    const careerDb = window.CAREERS_DATA;
    
    // Map goals to data keys
    let goalKey = user.careerGoal.toLowerCase().replace(/\s+/g, '-');
    if (goalKey.includes('cyber-security')) goalKey = 'cyber-security';

    if (careerDb[goalKey]) {
        roadmapSteps = careerDb[goalKey].path;
    } else {
        // Default checklist for custom / core engineering goals
        roadmapSteps = [
            `Learn core principles of ${user.careerGoal}`,
            `Master analytical aptitude & industry workflows`,
            `Develop technical projects and case studies`,
            `Acquire industry certifications (e.g., Coursera/NPTEL)`,
            `Create professional resume & prepare portfolio`,
            `Apply for professional internships or field jobs`
        ];
    }

    // Load checked states from local Storage user object
    const savedProgress = user.roadmapProgress || {};
    
    container.innerHTML = '';
    
    roadmapSteps.forEach((step, index) => {
        const isChecked = savedProgress[index] ? 'checked' : '';
        const itemHTML = `
            <div class="roadmap-checklist-item d-flex align-items-center">
                <div class="form-check m-0 flex-grow-1">
                    <input class="form-check-input check-roadmap" type="checkbox" id="step-${index}" data-index="${index}" ${isChecked} onchange="toggleStepProgress(${index})">
                    <label class="form-check-label text-secondary small fw-medium ms-2 cursor-pointer ${isChecked ? 'text-decoration-line-through text-muted' : ''}" for="step-${index}">
                        ${step}
                    </label>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', itemHTML);
    });

    calculateRoadmapPercentage(user);
}

function toggleStepProgress(index) {
    const user = window.DataStore.getCurrentUser();
    if (!user) return;

    const savedProgress = user.roadmapProgress || {};
    const checkbox = document.getElementById(`step-${index}`);
    const label = checkbox.nextElementSibling;

    if (checkbox.checked) {
        savedProgress[index] = true;
        label.classList.add('text-decoration-line-through', 'text-muted');
    } else {
        delete savedProgress[index];
        label.classList.remove('text-decoration-line-through', 'text-muted');
    }

    user.roadmapProgress = savedProgress;
    window.DataStore.setCurrentUser(user);

    calculateRoadmapPercentage(user);
    renderBadges(user);
}

function calculateRoadmapPercentage(user) {
    const checkboxes = document.querySelectorAll('.check-roadmap');
    const checkedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
    
    const percentage = checkboxes.length ? Math.round((checkedCount / checkboxes.length) * 100) : 0;

    const progressPercentText = document.getElementById('roadmapProgressPercent');
    const progressBar = document.getElementById('roadmapProgressBar');

    progressPercentText.innerText = `${percentage}%`;
    progressBar.style.width = `${percentage}%`;
    progressBar.setAttribute('aria-valuenow', percentage);
}

/* ==========================================================================
   Personalized Scholarships Section
   ========================================================================== */
function renderRecommendedScholarships(user) {
    const container = document.getElementById('recommendedScholarshipsContainer');
    container.innerHTML = '';

    const scholarships = window.SCHOLARSHIPS_DATA;
    let matches = [];

    // Simple gender recommendation or tech logic
    const isFemale = user.name.toLowerCase().endsWith('a') || user.name.toLowerCase().endsWith('i') || user.name.toLowerCase().includes('sanya') || user.name.toLowerCase().includes('ananya');
    
    if (isFemale) {
        // Show AICTE Pragati (For Girls) and Google WTM
        matches = scholarships.filter(s => s.id === 'aicte' || s.id === 'women-techmakers');
    } else {
        // Show NSP and Swanath (Government/Merit)
        matches = scholarships.filter(s => s.id === 'nsp' || s.id === 'aicte-swanath');
    }

    // Default fallbacks if matches array is small
    if (matches.length < 2) {
        matches = scholarships.slice(0, 2);
    }

    matches.forEach(item => {
        const badgeColor = item.category === 'Technical' ? 'bg-primary' : 'bg-success';
        const cardHTML = `
            <div class="col-sm-6">
                <div class="card h-100 bg-light-subtle border border-light p-3 rounded-3 shadow-sm hover-lift">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="badge ${badgeColor}-subtle text-primary border rounded-pill" style="font-size:0.75rem;">${item.category}</span>
                        <small class="text-danger fw-semibold" style="font-size:0.7rem;"><i class="far fa-calendar-alt me-1"></i>Apply soon</small>
                    </div>
                    <h6 class="fw-bold mb-1 text-primary text-truncate">${item.title}</h6>
                    <p class="text-secondary mb-3 text-truncate" style="font-size:0.8rem;">${item.reward}</p>
                    <a href="scholarships.html" class="btn btn-sm btn-outline-custom mt-auto w-100 py-1.5" style="font-size:0.75rem;">View Details</a>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', cardHTML);
    });
}

/* ==========================================================================
   Badge Shelf System
   ========================================================================== */
function renderBadges(user) {
    const badgeProfile = document.getElementById('badge-profile');
    const badgeAssessment = document.getElementById('badge-assessment');
    const badgeExplorer = document.getElementById('badge-explorer');

    // 1. Profile Completed badge (Always unlocked upon registration)
    badgeProfile.classList.remove('locked');

    // 2. Quiz Expert badge (assessment Result completes)
    if (user.assessmentResult) {
        badgeAssessment.classList.remove('locked');
    } else {
        badgeAssessment.classList.add('locked');
    }

    // 3. Explorer badge (Roadmap progress reaches 50%+)
    const checkboxes = document.querySelectorAll('.check-roadmap');
    const checkedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
    const progressPercent = checkboxes.length ? (checkedCount / checkboxes.length) * 100 : 0;

    if (progressPercent >= 50) {
        badgeExplorer.classList.remove('locked');
    } else {
        badgeExplorer.classList.add('locked');
    }
}
