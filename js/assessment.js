// EduPath AI - Assessment Quiz Controller

let currentQuestionIndex = 0;
const answers = {}; // Maps question index to selected option score
let resultsChart = null;

document.addEventListener('DOMContentLoaded', () => {
    // Session check is handled by main.js
    if (!window.DataStore.getCurrentUser()) return;

    // Load first question
    loadQuestion(currentQuestionIndex);
});

/* ==========================================================================
   Question Rendering
   ========================================================================== */
function loadQuestion(index) {
    const questions = window.ASSESSMENT_QUESTIONS;
    if (!questions || questions.length === 0) return;

    const q = questions[index];

    // Update Progress Details
    document.getElementById('questionCategory').innerText = `Category: ${q.category}`;
    document.getElementById('questionProgressText').innerText = `Question ${index + 1} of ${questions.length}`;
    
    // Progress Bar Width
    const percent = Math.round(((index + 1) / questions.length) * 100);
    const progressBar = document.getElementById('quizProgressBar');
    progressBar.style.width = `${percent}%`;
    progressBar.setAttribute('aria-valuenow', percent);

    // Set Question Text
    document.getElementById('questionText').innerText = q.text;

    // Render Options
    const optionsContainer = document.getElementById('questionOptionsContainer');
    optionsContainer.innerHTML = '';

    q.options.forEach((opt, optIdx) => {
        const optionCard = document.createElement('div');
        const isSelected = answers[index] !== undefined && answers[index].optionIndex === optIdx;
        
        optionCard.className = `assessment-option-card d-flex align-items-center ${isSelected ? 'selected' : ''}`;
        optionCard.innerHTML = `
            <div class="form-check m-0">
                <input class="form-check-input me-3" type="radio" name="options" id="opt-${optIdx}" value="${opt.score}" ${isSelected ? 'checked' : ''}>
                <label class="form-check-label fw-medium text-secondary" for="opt-${optIdx}">
                    ${opt.text}
                </label>
            </div>
        `;

        // Handle card click
        optionCard.onclick = () => selectOption(index, optIdx, opt.score);
        
        optionsContainer.appendChild(optionCard);
    });

    // Control navigation buttons
    const btnPrev = document.getElementById('btnPrevQuestion');
    const btnNext = document.getElementById('btnNextQuestion');

    if (index === 0) {
        btnPrev.classList.add('d-none');
    } else {
        btnPrev.classList.remove('d-none');
    }

    if (answers[index] !== undefined) {
        btnNext.disabled = false;
        btnNext.innerHTML = index === questions.length - 1 ? `Submit Assessment <i class="fas fa-check-circle ms-2"></i>` : `Next Question <i class="fas fa-arrow-right ms-2"></i>`;
    } else {
        btnNext.disabled = true;
        btnNext.innerHTML = index === questions.length - 1 ? `Submit Assessment <i class="fas fa-check-circle ms-2"></i>` : `Next Question <i class="fas fa-arrow-right ms-2"></i>`;
    }
}

function selectOption(qIdx, optIdx, score) {
    // Save answer
    answers[qIdx] = {
        optionIndex: optIdx,
        score: score
    };

    // Reload active question to refresh styles
    loadQuestion(qIdx);
}

/* ==========================================================================
   Quiz Navigation Triggers
   ========================================================================== */
function nextQuestion() {
    const questions = window.ASSESSMENT_QUESTIONS;
    
    if (currentQuestionIndex === questions.length - 1) {
        // Complete Quiz
        calculateAssessmentResults();
    } else {
        currentQuestionIndex++;
        loadQuestion(currentQuestionIndex);
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion(currentQuestionIndex);
    }
}

/* ==========================================================================
   Calculations & Scoring Algorithms
   ========================================================================== */
function calculateAssessmentResults() {
    const user = window.DataStore.getCurrentUser();
    if (!user) return;

    const questions = window.ASSESSMENT_QUESTIONS;
    
    // Initialize Category Scores
    const categoryTotals = {
        "Aptitude": 0,
        "Technology Interest": 0,
        "Leadership": 0,
        "Communication": 0,
        "Government Career Interest": 0
    };

    // Aggregate points per category
    questions.forEach((q, idx) => {
        const ans = answers[idx];
        if (ans) {
            categoryTotals[q.category] += ans.score;
        }
    });

    // Normalize category scores out of 100% (Since each has 4 questions with max score 5, max points per category = 20)
    const normalizedCategoryScores = {};
    for (let cat in categoryTotals) {
        normalizedCategoryScores[cat] = Math.round((categoryTotals[cat] / 20) * 100);
    }

    // Calculate Overall Readiness Score (Weighted Average)
    // Formula: 25% Aptitude + 25% Tech Interest + 20% Comm + 20% Lead + 10% Govt Interest
    const readinessScore = Math.round(
        (normalizedCategoryScores["Aptitude"] * 0.25) +
        (normalizedCategoryScores["Technology Interest"] * 0.25) +
        (normalizedCategoryScores["Communication"] * 0.20) +
        (normalizedCategoryScores["Leadership"] * 0.20) +
        (normalizedCategoryScores["Government Career Interest"] * 0.10)
    );

    // Calculate Career Alignment Matches (Equations out of 100%)
    // Each category has normalized value [0 - 100]
    const A = normalizedCategoryScores["Aptitude"];
    const T = normalizedCategoryScores["Technology Interest"];
    const L = normalizedCategoryScores["Leadership"];
    const C = normalizedCategoryScores["Communication"];
    const G = normalizedCategoryScores["Government Career Interest"];

    const careerMatches = {
        "Software Developer": Math.round((T * 0.5) + (A * 0.3) + (C * 0.2)),
        "AI Engineer": Math.round((T * 0.6) + (A * 0.35) + (C * 0.05)),
        "Data Scientist": Math.round((T * 0.5) + (A * 0.35) + (C * 0.15)),
        "Cyber Security": Math.round((T * 0.5) + (A * 0.3) + (L * 0.2)),
        "Business Analyst": Math.round((C * 0.4) + (A * 0.3) + (L * 0.3)),
        "Product Manager": Math.round((L * 0.4) + (C * 0.4) + (A * 0.2)),
        "UPSC": Math.round((G * 0.6) + (C * 0.2) + (L * 0.2)),
        "SSC CGL": Math.round((G * 0.5) + (A * 0.3) + (C * 0.2))
    };

    // Identify top recommended career
    let topCareer = "";
    let topScore = -1;
    for (let role in careerMatches) {
        if (careerMatches[role] > topScore) {
            topScore = careerMatches[role];
            topCareer = role;
        }
    }

    // Save results onto User Object
    user.assessmentResult = {
        readinessScore: readinessScore,
        categoryScores: normalizedCategoryScores,
        careerMatches: careerMatches,
        completedAt: new Date().toISOString()
    };
    user.profileCompletion = 100;

    window.DataStore.setCurrentUser(user);

    // Display Results Panels
    displayResultsScreen(user, topCareer, readinessScore, normalizedCategoryScores);
}

function displayResultsScreen(user, topCareer, readinessScore, categoryScores) {
    // Hide Quiz Panel, Show Results
    document.getElementById('quizContainerPanel').classList.add('d-none');
    document.getElementById('resultsContainerPanel').classList.remove('d-none');

    // Populate values
    document.getElementById('resultScore').innerText = readinessScore;
    document.getElementById('topRecommendedCareer').innerText = topCareer;

    // Render list breakdown
    const breakdownContainer = document.getElementById('resultDetailsBreakdown');
    breakdownContainer.innerHTML = '';

    const categoryIcons = {
        "Aptitude": "fa-calculator text-primary",
        "Technology Interest": "fa-code text-purple",
        "Leadership": "fa-users text-warning",
        "Communication": "fa-comments text-info",
        "Government Career Interest": "fa-university text-success"
    };

    for (let cat in categoryScores) {
        const score = categoryScores[cat];
        const barColor = score >= 75 ? 'bg-success' : (score >= 50 ? 'bg-primary' : 'bg-warning');
        
        const catHTML = `
            <div>
                <div class="d-flex justify-content-between align-items-center mb-1">
                    <span class="fw-semibold text-secondary"><i class="fas ${categoryIcons[cat]} me-2"></i>${cat}</span>
                    <span class="fw-bold text-primary">${score}%</span>
                </div>
                <div class="progress" style="height: 6px;">
                    <div class="progress-bar ${barColor}" role="progressbar" style="width: ${score}%;" aria-valuenow="${score}" aria-valuemin="0" aria-valuemax="100"></div>
                </div>
            </div>
        `;
        breakdownContainer.insertAdjacentHTML('beforeend', catHTML);
    }

    // Initialize Result Bar Chart
    initResultsBarChart(categoryScores);
}

function initResultsBarChart(categoryScores) {
    const ctx = document.getElementById('resultsBarChart').getContext('2d');
    
    const categories = Object.keys(categoryScores);
    const scores = Object.values(categoryScores);

    const isDarkMode = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDarkMode ? '#a1a5b7' : '#5e6278';
    const gridColor = isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)';

    resultsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: categories.map(c => c.split(' ')[0]), // Shorten labels
            datasets: [{
                label: 'Score Analysis (%)',
                data: scores,
                backgroundColor: [
                    'rgba(13, 110, 253, 0.75)',  // Primary Blue
                    'rgba(111, 66, 193, 0.75)',  // Purple
                    'rgba(255, 193, 7, 0.75)',    // Warning Yellow
                    'rgba(13, 202, 240, 0.75)',   // Info Cyan
                    'rgba(25, 135, 84, 0.75)'    // Success Green
                ],
                borderColor: [
                    '#0d6efd', '#6f42c1', '#ffc107', '#0dcaf0', '#198754'
                ],
                borderWidth: 1.5,
                borderRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    grid: { color: gridColor },
                    ticks: {
                        color: textColor,
                        font: { family: 'Inter', size: 11 }
                    },
                    min: 0,
                    max: 100
                },
                x: {
                    grid: { display: false },
                    ticks: {
                        color: textColor,
                        font: { family: 'Outfit', size: 12, weight: '500' }
                    }
                }
            }
        }
    });
}
