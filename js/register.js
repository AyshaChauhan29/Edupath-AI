// EduPath AI - Registration Wizard Controller

let currentStep = 1;
const totalSteps = 4;
const selectedSkills = new Set();

const SUGGESTED_SKILLS = [
    "Java", "Python", "SQL", "HTML", "CSS", "JavaScript", "React", "Node.js", 
    "MongoDB", "MySQL", "Spring Boot", "Machine Learning", "Data Science", 
    "Cyber Security", "Cloud Computing", "Leadership", "Communication"
];

document.addEventListener('DOMContentLoaded', () => {
    // Render initial suggestions
    renderSuggestedSkills(SUGGESTED_SKILLS);

    // Register skill input listeners
    const skillInput = document.getElementById('skillSearchInput');
    skillInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addCustomSkill();
        }
    });

    const btnAddSkill = document.getElementById('btnAddSkill');
    btnAddSkill.addEventListener('click', addCustomSkill);

    // Watch autocomplete typing
    skillInput.addEventListener('input', handleSkillSearch);

    // Watch Radio button change for Other/Custom Goal
    const careerRadios = document.getElementsByName('careerGoal');
    careerRadios.forEach(radio => {
        radio.addEventListener('change', handleCareerGoalChange);
    });
});

/* ==========================================================================
   Wizard Navigation & Validation
   ========================================================================== */
function navigateWizard(direction) {
    const activePanel = document.getElementById(`stepPanel-${currentStep}`);
    
    // Check validation if moving forward
    if (direction === 1) {
        if (!validateStep(currentStep)) {
            return;
        }
    }

    // Update Step Number
    currentStep += direction;

    // Boundary cap
    if (currentStep < 1) currentStep = 1;
    if (currentStep > totalSteps) currentStep = totalSteps;

    // Toggle panels
    for (let i = 1; i <= totalSteps; i++) {
        const panel = document.getElementById(`stepPanel-${i}`);
        if (i === currentStep) {
            panel.classList.remove('d-none');
        } else {
            panel.classList.add('d-none');
        }
    }

    updateProgressUI();
}

function validateStep(step) {
    const panel = document.getElementById(`stepPanel-${step}`);
    const requiredInputs = panel.querySelectorAll('[required]');
    
    let isValid = true;
    
    // Default HTML5 Validation Check
    requiredInputs.forEach(input => {
        if (!input.checkValidity()) {
            input.reportValidity();
            isValid = false;
        }
    });

    if (!isValid) return false;

    // Custom Validation
    if (step === 1) {
        const email = document.getElementById('email').value.trim();
        const users = JSON.parse(localStorage.getItem('registeredUsers')) || [];
        const emailExists = users.some(u => u.email === email);
        const emailInput = document.getElementById('email');

        if (emailExists) {
            emailInput.classList.add('is-invalid');
            document.getElementById('emailFeedback').style.display = 'block';
            return false;
        } else {
            emailInput.classList.remove('is-invalid');
            document.getElementById('emailFeedback').style.display = 'none';
        }
    }

    if (step === 3) {
        // Warn if no skills are selected
        if (selectedSkills.size === 0) {
            alert("Please add at least one skill or interest tag to personalize your path!");
            return false;
        }
    }

    return true;
}

function updateProgressUI() {
    // 1. Update Step Node Classes
    for (let i = 1; i <= totalSteps; i++) {
        const container = document.getElementById(`stepNode-${i}`);
        const node = container.querySelector('.wizard-step-node');
        
        container.classList.remove('active');
        node.classList.remove('active', 'completed');

        if (i === currentStep) {
            container.classList.add('active');
            node.classList.add('active');
        } else if (i < currentStep) {
            node.classList.add('completed');
        }
    }

    // 2. Update Progress Line Fill Percentage
    const progressBar = document.getElementById('wizardProgressBar');
    const fillPercent = ((currentStep - 1) / (totalSteps - 1)) * 80; // Scaled to keep alignment inside padding
    progressBar.style.width = `${fillPercent}%`;

    // 3. Toggle Control Buttons
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');
    const btnSubmit = document.getElementById('btnSubmit');

    if (currentStep === 1) {
        btnPrev.classList.add('d-none');
    } else {
        btnPrev.classList.remove('d-none');
    }

    if (currentStep === totalSteps) {
        btnNext.classList.add('d-none');
        btnSubmit.classList.remove('d-none');
    } else {
        btnNext.classList.remove('d-none');
        btnSubmit.classList.add('d-none');
    }
}

/* ==========================================================================
   Skill Tags Input Handlers
   ========================================================================== */
function renderSuggestedSkills(skillsList) {
    const container = document.getElementById('suggestedSkillsContainer');
    container.innerHTML = '';
    
    skillsList.forEach(skill => {
        if (!selectedSkills.has(skill)) {
            const span = document.createElement('span');
            span.className = 'suggested-skill-tag';
            span.innerText = skill;
            span.onclick = () => addSkillTag(skill);
            container.appendChild(span);
        }
    });
}

function addSkillTag(skill) {
    const formattedSkill = skill.trim();
    if (!formattedSkill || selectedSkills.has(formattedSkill)) return;

    selectedSkills.add(formattedSkill);
    updateSelectedSkillsUI();
    
    // Clear and reset autocomplete suggestions
    document.getElementById('skillSearchInput').value = '';
    renderSuggestedSkills(SUGGESTED_SKILLS);
}

function addCustomSkill() {
    const input = document.getElementById('skillSearchInput');
    const skill = input.value.trim();
    if (skill) {
        addSkillTag(skill);
    }
}

function removeSkillTag(skill) {
    selectedSkills.delete(skill);
    updateSelectedSkillsUI();
    renderSuggestedSkills(SUGGESTED_SKILLS);
}

function updateSelectedSkillsUI() {
    const container = document.getElementById('selectedSkillsContainer');
    const noSkillsText = document.getElementById('noSkillsText');

    container.innerHTML = '';

    if (selectedSkills.size === 0) {
        container.appendChild(noSkillsText);
        return;
    }

    selectedSkills.forEach(skill => {
        const tag = document.createElement('span');
        tag.className = 'skill-tag';
        tag.innerHTML = `
            ${skill}
            <button type="button" class="btn-close-skill" onclick="removeSkillTag('${skill}')" aria-label="Remove skill">
                <i class="fas fa-times"></i>
            </button>
        `;
        container.appendChild(tag);
    });
}

function handleSkillSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
        renderSuggestedSkills(SUGGESTED_SKILLS);
        return;
    }

    const filtered = SUGGESTED_SKILLS.filter(skill => 
        skill.toLowerCase().includes(query)
    );
    renderSuggestedSkills(filtered);
}

/* ==========================================================================
   Career Goal Controls
   ========================================================================== */
function handleCareerGoalChange(e) {
    const customContainer = document.getElementById('customGoalInputContainer');
    const customInput = document.getElementById('customCareerGoal');

    if (e.target.value === 'Other') {
        customContainer.classList.remove('d-none');
        customInput.setAttribute('required', 'true');
        customInput.focus();
    } else {
        customContainer.classList.add('d-none');
        customInput.removeAttribute('required');
        customInput.value = '';
    }
}

/* ==========================================================================
   Registration Form Submission
   ========================================================================== */
function handleRegistrationSubmit(e) {
    e.preventDefault();

    // Double check last step goal choice
    const isOtherGoal = document.getElementById('goal-other').checked;
    let selectedGoal = "";
    
    if (isOtherGoal) {
        selectedGoal = document.getElementById('customCareerGoal').value.trim();
    } else {
        const activeRadio = document.querySelector('input[name="careerGoal"]:checked');
        selectedGoal = activeRadio ? activeRadio.value : "";
    }

    if (!selectedGoal) {
        alert("Please select a career goal!");
        return;
    }

    // Assemble User Object
    const newUser = {
        name: document.getElementById('fullName').value.trim(),
        email: document.getElementById('email').value.trim(),
        mobile: document.getElementById('mobile').value.trim(),
        password: document.getElementById('password').value,
        college: document.getElementById('collegeName').value.trim(),
        branch: document.getElementById('branchName').value,
        semester: parseInt(document.getElementById('semester').value),
        cgpa: parseFloat(document.getElementById('cgpa').value),
        skills: Array.from(selectedSkills),
        careerGoal: selectedGoal,
        profileCompletion: 80, // High starting profile completion
        assessmentResult: null // Set upon quiz completion
    };

    // Save User Session & Database
    window.DataStore.setCurrentUser(newUser);

    // Redirect to Dashboard
    window.location.href = 'dashboard.html';
}
