// EduPath AI - Educator & Admin Panel Controller

let adminPieChart = null;
let adminBarChart = null;

document.addEventListener('DOMContentLoaded', () => {
    // 1. Guard check for admin auth
    const isAdmin = localStorage.getItem('isAdminLoggedIn');
    if (isAdmin !== 'true') {
        alert("Access Denied. Please log in through the Admin Portal.");
        window.location.href = 'login.html';
        return;
    }

    // 2. Fetch all registered users
    const students = JSON.parse(localStorage.getItem('registeredUsers')) || [];

    // 3. Render analytical KPIs
    calculateAdminKPIs(students);

    // 4. Draw aggregate charts
    initAdminCharts(students);

    // 5. Populate student tables
    renderStudentTable(students);
});

function logoutAdmin() {
    localStorage.removeItem('isAdminLoggedIn');
    window.location.href = 'login.html';
}

/* ==========================================================================
   KPI Summary Calculations
   ========================================================================== */
function calculateAdminKPIs(students) {
    const totalCount = students.length;
    document.getElementById('admin-kpi-students').innerText = totalCount;

    if (totalCount === 0) {
        document.getElementById('admin-kpi-cgpa').innerText = '0.00';
        document.getElementById('admin-kpi-assessed').innerText = '0%';
        document.getElementById('admin-kpi-career').innerText = 'N/A';
        return;
    }

    // Average CGPA
    const sumCgpa = students.reduce((sum, s) => sum + (s.cgpa || 0), 0);
    const avgCgpa = (sumCgpa / totalCount).toFixed(2);
    document.getElementById('admin-kpi-cgpa').innerText = avgCgpa;

    // Assessed percentage
    const assessedCount = students.filter(s => s.assessmentResult).length;
    const assessedPercent = Math.round((assessedCount / totalCount) * 100);
    document.getElementById('admin-kpi-assessed').innerText = `${assessedPercent}%`;

    // Top Preferred Career
    const careerCounts = {};
    students.forEach(s => {
        const goal = s.careerGoal;
        if (goal) {
            careerCounts[goal] = (careerCounts[goal] || 0) + 1;
        }
    });

    let topCareer = "N/A";
    let maxVal = -1;
    for (let c in careerCounts) {
        if (careerCounts[c] > maxVal) {
            maxVal = careerCounts[c];
            topCareer = c;
        }
    }
    document.getElementById('admin-kpi-career').innerText = topCareer;
}

/* ==========================================================================
   Chart.js Implementations
   ========================================================================== */
function initAdminCharts(students) {
    const pieCtx = document.getElementById('adminPieChart').getContext('2d');
    const barCtx = document.getElementById('adminBarChart').getContext('2d');

    const isDarkMode = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDarkMode ? '#a1a5b7' : '#5e6278';
    const gridColor = isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)';

    // A. Preferred Careers Data
    const careerGroup = {};
    students.forEach(s => {
        if (s.careerGoal) {
            careerGroup[s.careerGoal] = (careerGroup[s.careerGoal] || 0) + 1;
        }
    });

    const pieLabels = Object.keys(careerGroup);
    const pieData = Object.values(careerGroup);

    if (adminPieChart) adminPieChart.destroy();
    adminPieChart = new Chart(pieCtx, {
        type: 'doughnut',
        data: {
            labels: pieLabels,
            datasets: [{
                data: pieData,
                backgroundColor: [
                    '#0d6efd', '#6f42c1', '#198754', '#ffc107', '#0dcaf0', '#d63384', '#fd7e14'
                ],
                borderWidth: isDarkMode ? 2 : 1,
                borderColor: isDarkMode ? '#12162f' : '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: textColor,
                        boxWidth: 12,
                        font: { family: 'Inter', size: 11 }
                    }
                }
            }
        }
    });

    // B. Average Readiness score by Branch
    const branchScores = {};
    const branchCounts = {};

    students.forEach(s => {
        // Group branch & sum scores
        if (s.branch && s.assessmentResult) {
            branchScores[s.branch] = (branchScores[s.branch] || 0) + s.assessmentResult.readinessScore;
            branchCounts[s.branch] = (branchCounts[s.branch] || 0) + 1;
        }
    });

    const barLabels = Object.keys(branchScores);
    const barData = barLabels.map(branch => Math.round(branchScores[branch] / branchCounts[branch]));

    if (adminBarChart) adminBarChart.destroy();
    adminBarChart = new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: barLabels.map(l => l.length > 15 ? l.substring(0, 15) + '...' : l), // short labels
            datasets: [{
                label: 'Avg Readiness Score (%)',
                data: barData,
                backgroundColor: 'rgba(111, 66, 193, 0.75)',
                borderColor: '#6f42c1',
                borderWidth: 1,
                borderRadius: 4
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
                        font: { family: 'Inter', size: 10 }
                    },
                    min: 0,
                    max: 100
                },
                x: {
                    grid: { display: false },
                    ticks: {
                        color: textColor,
                        font: { family: 'Outfit', size: 11, weight: '500' }
                    }
                }
            }
        }
    });
}

/* ==========================================================================
   Search & Filter Table List
   ========================================================================== */
function handleStudentSearch() {
    const students = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    renderStudentTable(students);
}

function renderStudentTable(students) {
    const query = document.getElementById('studentSearchQuery').value.toLowerCase().trim();
    const tableBody = document.getElementById('adminStudentTableBody');

    tableBody.innerHTML = '';

    const filtered = students.filter(s => {
        if (!query) return true;
        return s.name.toLowerCase().includes(query) ||
               s.college.toLowerCase().includes(query) ||
               s.branch.toLowerCase().includes(query) ||
               s.careerGoal.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-4 text-secondary">
                    <i class="fas fa-user-slash fs-3 mb-2"></i><br>
                    No matching student profiles found.
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(s => {
        const hasResult = s.assessmentResult;
        const scoreBadge = hasResult ? 
            `<span class="badge bg-success-subtle text-success border border-success-subtle px-2 py-1 rounded">${hasResult.readinessScore}%</span>` : 
            `<span class="badge bg-secondary-subtle text-secondary border px-2 py-1 rounded">Pending</span>`;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="fw-bold text-primary">${s.name}</div>
                <small class="text-secondary" style="font-size:0.75rem;">${s.email}</small>
            </td>
            <td>
                <div class="small fw-semibold">${s.college}</div>
                <small class="text-secondary" style="font-size:0.75rem;">${s.branch}</small>
            </td>
            <td class="text-secondary small font-semibold">${s.semester}th</td>
            <td class="text-secondary small font-semibold">${s.cgpa.toFixed(2)}</td>
            <td><span class="badge bg-primary-subtle text-primary border border-primary-subtle px-2 py-1 rounded">${s.careerGoal}</span></td>
            <td>${scoreBadge}</td>
            <td class="text-end">
                <button class="btn btn-sm btn-outline-custom" onclick="viewStudentModal('${s.email}')">
                    <i class="fas fa-eye me-1"></i>View Profile
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

/* ==========================================================================
   Details Modal View
   ========================================================================== */
function viewStudentModal(email) {
    const students = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    const student = students.find(s => s.email === email);
    if (!student) return;

    const modalBody = document.getElementById('modalStudentDetailsBody');
    
    // Skill tags
    let skillTagsHTML = '';
    if (student.skills && student.skills.length > 0) {
        student.skills.forEach(s => {
            skillTagsHTML += `<span class="skill-tag">${s}</span>`;
        });
    } else {
        skillTagsHTML = `<span class="text-muted small">No skills registered.</span>`;
    }

    // Assessment Results breakdown
    let assessmentSummaryHTML = '';
    if (student.assessmentResult) {
        const scores = student.assessmentResult.categoryScores;
        let scoreRows = '';

        for (let cat in scores) {
            const val = scores[cat];
            const color = val >= 75 ? 'bg-success' : (val >= 50 ? 'bg-primary' : 'bg-warning');
            scoreRows += `
                <div class="col-sm-6 mb-3">
                    <div class="d-flex justify-content-between text-secondary small fw-semibold mb-1">
                        <span>${cat}</span>
                        <span class="text-primary fw-bold">${val}%</span>
                    </div>
                    <div class="progress" style="height: 6px;">
                        <div class="progress-bar ${color}" style="width: ${val}%;"></div>
                    </div>
                </div>
            `;
        }

        assessmentSummaryHTML = `
            <div class="border-top border-color pt-4 mt-4">
                <h6 class="fw-bold text-primary mb-3"><i class="fas fa-clipboard-list me-2"></i>Diagnostic Quiz Scores</h6>
                <div class="row bg-light-subtle p-3 border rounded g-3 mb-3">
                    <div class="col-6">
                        <small class="text-secondary d-block">Overall Career Readiness Score</small>
                        <h3 class="fw-extrabold text-success mb-0">${student.assessmentResult.readinessScore}/100</h3>
                    </div>
                    <div class="col-6">
                        <small class="text-secondary d-block">Assessment Time</small>
                        <strong class="text-primary">${new Date(student.assessmentResult.completedAt).toLocaleString()}</strong>
                    </div>
                </div>
                <div class="row">
                    ${scoreRows}
                </div>
            </div>
        `;
    } else {
        assessmentSummaryHTML = `
            <div class="border-top border-color pt-4 mt-4 text-center py-4 bg-light-subtle rounded border">
                <i class="fas fa-user-clock text-secondary fs-3 mb-2"></i>
                <h6 class="fw-bold text-secondary">Diagnostic Quiz Pending</h6>
                <p class="text-secondary mb-0 small">This student hasn't completed their career suitability test yet.</p>
            </div>
        `;
    }

    // Injected template
    modalBody.innerHTML = `
        <div class="row g-4">
            <!-- Left Info Panel -->
            <div class="col-md-6">
                <h6 class="fw-bold text-primary mb-3"><i class="fas fa-user-graduate me-2"></i>Academic Profile</h6>
                <table class="table table-sm table-borderless text-secondary mb-0 small">
                    <tr>
                        <td class="fw-semibold" style="width:35%">Full Name</td>
                        <td>: ${student.name}</td>
                    </tr>
                    <tr>
                        <td class="fw-semibold">Email ID</td>
                        <td>: ${student.email}</td>
                    </tr>
                    <tr>
                        <td class="fw-semibold">Mobile No</td>
                        <td>: ${student.mobile}</td>
                    </tr>
                    <tr>
                        <td class="fw-semibold">College</td>
                        <td>: ${student.college}</td>
                    </tr>
                    <tr>
                        <td class="fw-semibold">Branch</td>
                        <td>: ${student.branch}</td>
                    </tr>
                    <tr>
                        <td class="fw-semibold">Current Sem</td>
                        <td>: ${student.semester}th Semester</td>
                    </tr>
                    <tr>
                        <td class="fw-semibold">CGPA</td>
                        <td>: <strong class="text-primary">${student.cgpa.toFixed(2)}</strong></td>
                    </tr>
                    <tr>
                        <td class="fw-semibold">Registered Goal</td>
                        <td>: <span class="badge bg-primary-subtle text-primary border border-primary-subtle px-2 py-0.5 rounded">${student.careerGoal}</span></td>
                    </tr>
                </table>
            </div>

            <!-- Right Skills Panel -->
            <div class="col-md-6 border-start-md ps-md-4">
                <h6 class="fw-bold text-primary mb-3"><i class="fas fa-tools me-2"></i>Skills Inventory Tags</h6>
                <div class="p-3 border rounded bg-light-subtle" style="min-height: 120px;">
                    ${skillTagsHTML}
                </div>
            </div>
        </div>

        ${assessmentSummaryHTML}
    `;

    // Show modal using Bootstrap helper instance
    const studentModal = new bootstrap.Modal(document.getElementById('studentDetailModal'));
    studentModal.show();
}
