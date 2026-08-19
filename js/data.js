// EduPath AI - Central Data Store

const ASSESSMENT_QUESTIONS = [
    // Aptitude (4 questions)
    {
        id: 1,
        category: "Aptitude",
        text: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
        options: [
            { text: "120 meters", score: 0 },
            { text: "150 meters", score: 5 },
            { text: "324 meters", score: 0 },
            { text: "180 meters", score: 0 }
        ]
    },
    {
        id: 2,
        category: "Aptitude",
        text: "Find the missing number in the series: 3, 5, 9, 17, 33, ...",
        options: [
            { text: "50", score: 0 },
            { text: "60", score: 0 },
            { text: "65", score: 5 },
            { text: "48", score: 0 }
        ]
    },
    {
        id: 3,
        category: "Aptitude",
        text: "A sum of money at simple interest amounts to Rs. 815 in 3 years and to Rs. 854 in 4 years. The sum is:",
        options: [
            { text: "Rs. 650", score: 0 },
            { text: "Rs. 690", score: 0 },
            { text: "Rs. 698", score: 5 },
            { text: "Rs. 700", score: 0 }
        ]
    },
    {
        id: 4,
        category: "Aptitude",
        text: "If a developer can write 5 scripts in 2 hours, how many scripts can 3 developers write in 6 hours working at the same pace?",
        options: [
            { text: "15 scripts", score: 0 },
            { text: "30 scripts", score: 0 },
            { text: "45 scripts", score: 5 },
            { text: "25 scripts", score: 0 }
        ]
    },
    // Technology Interest (4 questions - Likert Scale style)
    {
        id: 5,
        category: "Technology Interest",
        text: "I enjoy solving logical problems, coding algorithms, and designing user interfaces or backend systems.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    },
    {
        id: 6,
        category: "Technology Interest",
        text: "I am fascinated by statistics, pattern recognition in datasets, and building neural networks / AI models.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    },
    {
        id: 7,
        category: "Technology Interest",
        text: "I am highly interested in cybersecurity, ethical hacking, firewalls, and network protection mechanism.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    },
    {
        id: 8,
        category: "Technology Interest",
        text: "I prefer automation scripting, configuring servers, managing cloud services (AWS/Azure), and CI/CD pipelines.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    },
    // Leadership (4 questions)
    {
        id: 9,
        category: "Leadership",
        text: "When working in groups, I naturally take charge of coordinating tasks, setting deadlines, and resolving conflicts.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    },
    {
        id: 10,
        category: "Leadership",
        text: "I enjoy analyzing customer needs, outlining product strategies, and collaborating with cross-functional teams to build products.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    },
    {
        id: 11,
        category: "Leadership",
        text: "I prioritize strategic long-term planning and business growth over day-to-day technical troubleshooting.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    },
    {
        id: 12,
        category: "Leadership",
        text: "I feel comfortable taking high-risk decisions and taking accountability for the team's failures or successes.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    },
    // Communication (4 questions)
    {
        id: 13,
        category: "Communication",
        text: "I find it easy to explain complex technical concepts in plain, simple terms to non-technical individuals.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    },
    {
        id: 14,
        category: "Communication",
        text: "I enjoy writing documentations, creating public presentations, and speaking at events or client pitches.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    },
    {
        id: 15,
        category: "Communication",
        text: "I active listen to others' viewpoints before proposing my solutions in general discussions.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    },
    {
        id: 16,
        category: "Communication",
        text: "I am comfortable negotiating resources, convincing stakeholders, and mediating agreements.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    },
    // Government Career Interest (4 questions)
    {
        id: 17,
        category: "Government Career Interest",
        text: "I am highly interested in pursuing administrative public services, policy formulation, and governance.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    },
    {
        id: 18,
        category: "Government Career Interest",
        text: "I have a strong inclination toward general studies, current affairs, Indian polity, history, and economics.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    },
    {
        id: 19,
        category: "Government Career Interest",
        text: "I prefer jobs that provide public service authority, job security, social impact, and structured administrative hierarchies.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    },
    {
        id: 20,
        category: "Government Career Interest",
        text: "I am willing to dedicate 1-2 years of intensive preparation for highly competitive examinations like UPSC, SSC, or banking tests.",
        options: [
            { text: "Strongly Disagree", score: 1 },
            { text: "Disagree", score: 2 },
            { text: "Neutral", score: 3 },
            { text: "Agree", score: 4 },
            { text: "Strongly Agree", score: 5 }
        ]
    }
];

const CAREERS_DATA = {
    "software-developer": {
        title: "Software Developer",
        description: "Designs, codes, tests, and maintains software applications using programming languages. Drives innovation in desktop, web, or mobile platforms.",
        salary: "₹4.5 LPA - ₹18.0 LPA",
        skills: ["Java", "Python", "SQL", "HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB", "MySQL", "Spring Boot"],
        certifications: ["AWS Certified Developer", "Oracle Certified Professional Java SE", "Scrum Alliance Certified ScrumMaster (CSM)"],
        path: [
            "Learn programming fundamentals (e.g., Python, Java, JavaScript)",
            "Understand Data Structures & Algorithms (DSA)",
            "Build database skills (SQL/NoSQL) and learn REST APIs",
            "Develop frontend/backend projects (HTML, React, Node.js)",
            "Learn git version control and collaborate on open source"
        ],
        roadmap: [
            { stage: "Stage 1: Core Fundamentals", details: "Learn HTML/CSS, basic JavaScript, and one primary language like Java or Python. Master OOP concepts." },
            { stage: "Stage 2: Databases & Tools", details: "Learn Relational Databases (MySQL/PostgreSQL), SQL syntax, Git version control, and Linux fundamentals." },
            { stage: "Stage 3: Advanced Frameworks", details: "Master Node.js/Express, React, or Spring Boot. Understand REST API design and software testing." },
            { stage: "Stage 4: Projects & Systems", details: "Build 2-3 full-stack projects, learn Data Structures & Algorithms, and do a professional software internship." }
        ]
    },
    "ai-engineer": {
        title: "AI Engineer",
        description: "Builds and deploys machine learning models, neural networks, and AI algorithms. Works with natural language processing, computer vision, and LLMs.",
        salary: "₹6.0 LPA - ₹25.0 LPA",
        skills: ["Python", "Machine Learning", "Data Science", "SQL", "MongoDB", "JavaScript"],
        certifications: ["TensorFlow Developer Certificate", "Google Cloud Professional ML Engineer", "Microsoft Certified: Azure AI Engineer Associate"],
        path: [
            "Strengthen linear algebra, calculus, probability, and statistics",
            "Learn Python and core data science libraries (NumPy, Pandas, Matplotlib)",
            "Master Classical Machine Learning Algorithms (Regression, Trees, SVMs)",
            "Dive into Deep Learning (Neural Networks, PyTorch/TensorFlow)",
            "Learn MLOps to deploy and monitor AI models in production"
        ],
        roadmap: [
            { stage: "Stage 1: Math & Python", details: "Master Linear Algebra, Statistics, and Python. Learn Pandas and NumPy for basic data manipulation." },
            { stage: "Stage 2: Machine Learning Core", details: "Study Scikit-Learn. Implement linear regression, decision trees, clustering, and evaluate models using cross-validation." },
            { stage: "Stage 3: Deep Learning & NLP", details: "Learn TensorFlow or PyTorch. Build Convolutional Neural Networks (CNNs) for vision and RNNs/Transformers for NLP." },
            { stage: "Stage 4: Deployment (MLOps)", details: "Learn model optimization, containerization with Docker, Cloud AI platforms (AWS/GCP), and deploy API endpoints." }
        ]
    },
    "data-scientist": {
        title: "Data Scientist",
        description: "Analyzes and interprets complex data to help organizations make better decisions. Constructs predictive models, designs experiments, and builds dashboards.",
        salary: "₹5.0 LPA - ₹22.0 LPA",
        skills: ["Python", "Data Science", "Machine Learning", "SQL", "MySQL", "MongoDB", "Communication"],
        certifications: ["IBM Data Science Professional Certificate", "Google Data Analytics Professional Certificate", "SAS Certified Data Scientist"],
        path: [
            "Learn SQL for querying databases and Python for data analysis",
            "Master exploratory data analysis (EDA) and data visualization tools (Tableau, PowerBI)",
            "Study regression modeling, hypothesis testing, and statistical inferences",
            "Learn core machine learning techniques (supervised & unsupervised learning)",
            "Improve communication skills to tell stories using business data metrics"
        ],
        roadmap: [
            { stage: "Stage 1: SQL & Data Wrangling", details: "Learn SQL querying in depth. Master Python Pandas and Matplotlib/Seaborn for visual analysis." },
            { stage: "Stage 2: Advanced Statistics", details: "Learn Hypothesis Testing, A/B Testing, Probability Distributions, and Regression Analysis." },
            { stage: "Stage 3: Machine Learning & BI", details: "Learn predictive modeling and master BI tools like Tableau or PowerBI for business insights." },
            { stage: "Stage 4: Capstone & Domain", details: "Complete a real-world predictive analytics project and specialize in a sector (Finance, Health, Retail)." }
        ]
    },
    "cyber-security": {
        title: "Cyber Security Engineer",
        description: "Protects computer systems, networks, and data from security breaches. Audits infrastructure, implements firewalls, and monitors for cyber threats.",
        salary: "₹4.5 LPA - ₹18.0 LPA",
        skills: ["Cyber Security", "Cloud Computing", "SQL", "Java", "Python", "Leadership"],
        certifications: ["CompTIA Security+", "Certified Information Systems Security Professional (CISSP)", "Certified Ethical Hacker (CEH)"],
        path: [
            "Learn networking protocols (TCP/IP, DNS) and operating systems (Linux)",
            "Understand vulnerabilities, common exploits, and cryptographic methods",
            "Learn shell scripting and defensive tools (Wireshark, Nmap, Splunk)",
            "Study cloud security principles and security compliance (ISO 27001)",
            "Participate in CTF (Capture the Flag) hackathons to practice hacking ethically"
        ],
        roadmap: [
            { stage: "Stage 1: Networking & OS", details: "Learn CompTIA Network+ material, understand Linux administration, CLI commands, and network protocols." },
            { stage: "Stage 2: Security Basics", details: "Learn cryptography, firewall setups, and study CompTIA Security+ concepts. Understand authentication systems." },
            { stage: "Stage 3: Penetration Testing", details: "Learn vulnerability assessment, exploitation methods, penetration testing tools, and ethical hacking scripts (CEH)." },
            { stage: "Stage 4: Cloud & Ops", details: "Implement cloud security controls (AWS/Azure), SIEM (Splunk), threat hunting, and security incident response frameworks." }
        ]
    },
    "product-manager": {
        title: "Product Manager",
        description: "Owns the product lifecycle, defining features, collaborating with developers/designers, and ensuring the product matches user needs and business goals.",
        salary: "₹7.0 LPA - ₹28.0 LPA",
        skills: ["Leadership", "Communication", "Data Science", "SQL", "HTML", "CSS"],
        certifications: ["Product School Product Manager Certificate (PMC)", "AIPMM Certified Product Manager (CPM)", "Pragmatic Institute Certified Product Manager"],
        path: [
            "Develop strong understanding of Software Development Lifecycles (SDLC)",
            "Learn User Experience (UX) principles and wireframing tools (Figma)",
            "Practice writing Product Requirement Documents (PRDs) and user stories",
            "Learn business metrics, analytics, and agile frameworks (Scrum/Kanban)",
            "Refine cross-functional communication and public presentation abilities"
        ],
        roadmap: [
            { stage: "Stage 1: Business & Tech Basics", details: "Understand software development basics. Learn UX/UI principles, agile frameworks, and product metrics." },
            { stage: "Stage 2: Product Strategy", details: "Learn customer development interviews, market research, wireframing (Figma), and PRD writing." },
            { stage: "Stage 3: Data Analytics & Growth", details: "Learn SQL, A/B testing analytics, user behavioral tracking (Amplitude/Mixpanel), and roadmapping tools (Jira)." },
            { stage: "Stage 4: Launch & Leadership", details: "Lead mock/real product launches, practice backlog prioritization, stakeholders alignment, and go-to-market strategies." }
        ]
    },
    "business-analyst": {
        title: "Business Analyst",
        description: "Bridges the gap between IT and business teams. Gathers system requirements, analyzes processes, and provides data-backed operational improvements.",
        salary: "₹4.0 LPA - ₹15.0 LPA",
        skills: ["Communication", "Leadership", "SQL", "Excel", "Data Science", "Python"],
        certifications: ["Certified Business Analysis Professional (CBAP)", "PMI Professional in Business Analysis (PMI-PBA)"],
        path: [
            "Master advanced Microsoft Excel, including data analysis toolkits and macros",
            "Learn SQL to retrieve data and build dashboards using Tableau or PowerBI",
            "Develop business process modeling skills (BPMN diagrams)",
            "Improve requirement gathering, documentation, and stakeholder interaction skills",
            "Learn basic agile framework concepts and software lifecycles"
        ],
        roadmap: [
            { stage: "Stage 1: Spreadsheet Mastery", details: "Become an expert in Excel (Pivot Tables, VLOOKUPs, Data Model). Learn business analysis fundamentals." },
            { stage: "Stage 2: SQL & Reporting", details: "Learn relational database structures, SQL scripts, and build dashboards in PowerBI/Tableau." },
            { stage: "Stage 3: Process Modeling", details: "Learn Business Process Model and Notation (BPMN), use tools like MS Visio or Lucidchart to map user journeys." },
            { stage: "Stage 4: Requirement Specs", details: "Master writing Functional Specification Documents (FSD), Agile user stories, and conducting stakeholder workshops." }
        ]
    },
    "upsc": {
        title: "Civil Services (UPSC IAS/IPS)",
        description: "Prestigious government career in public administration, policy making, law enforcement, and developmental programs. Evaluated via the UPSC Civil Services Examination.",
        salary: "₹6.7 Lakhs (Basic starting pay + allowances & perks)",
        skills: ["Leadership", "Communication", "Writing Skills", "General Studies", "Analytical Thinking"],
        certifications: ["Civil Services Academy Training (LBSNAA) upon qualifying"],
        path: [
            "Read newspaper regularly (The Hindu/Indian Express) for current affairs",
            "Master NCERT books (Classes 6-12) for History, Geography, Polity, Economics",
            "Select an optional subject based on background and interest",
            "Practice answer writing for UPSC Mains and complete mock test papers",
            "Develop public presentation skills and structural thinking for the UPSC Interview"
        ],
        roadmap: [
            { stage: "Stage 1: Core Base (NCERTs)", details: "Read NCERTs of History, Polity, Geography, and Economy. Start reading daily national newspapers." },
            { stage: "Stage 2: Standard Books & Optional", details: "Read standard texts (Laxmikanth, Ramesh Singh, Spectrum). Finalize and start Optional Subject prep." },
            { stage: "Stage 3: Answer Writing & Prelims Prep", details: "Begin answer writing. Do extensive GS test series. Solve 50+ Prelims mocks, master CSAT (Aptitude)." },
            { stage: "Stage 4: Mains & Interview Focus", details: "Revise GS papers, practice essays, refine Optional. Participate in mock interviews to build administrative traits." }
        ]
    },
    "ssc-cgl": {
        title: "Staff Selection Commission (SSC CGL)",
        description: "Group B & C government jobs in ministries, departments, and organizations of the Govt of India (e.g., Inspector, Assistant Section Officer, Auditor).",
        salary: "₹3.5 Lakhs - ₹9.0 Lakhs (Including allowances)",
        skills: ["Aptitude", "General Studies", "English Comprehension", "Logical Reasoning"],
        certifications: ["None required (Selection based on exam performance)"],
        path: [
            "Master Quantitative Aptitude topics (Arithmetic and Advanced Mathematics)",
            "Learn Logical Reasoning methods and practice puzzles",
            "Build English vocabulary, grammar rules, and reading comprehension",
            "Cover basic General Studies (Polity, History, Geography, General Science)",
            "Solve computer-based tier mocks to increase speed and accuracy"
        ],
        roadmap: [
            { stage: "Stage 1: Quantitative & Reasoning", details: "Master Arithmetic & Advanced Math tricks. Practice logical puzzles, series, coding-decoding." },
            { stage: "Stage 2: English & General Studies", details: "Study English grammar rules, vocab cards. Read basic science, history, and polity capsules." },
            { stage: "Stage 3: Tier 1 Mocks & Speed", details: "Practice online test series daily to solve 100 questions in 60 minutes. Analyze weaker sections." },
            { stage: "Stage 4: Tier 2 Advanced & Typing", details: "Focus on higher-level maths and english comprehension. Practice keyboard typing test rules." }
        ]
    }
};

const SCHOLARSHIPS_DATA = [
    {
        id: "aicte",
        title: "AICTE Pragati Scholarship for Girls",
        description: "Empowers meritorious girls pursuing technical education (Degree or Diploma) in AICTE-approved institutions.",
        reward: "₹50,000 per annum + contingencies",
        deadline: "31st October (Tentative)",
        category: "Technical",
        tags: ["Government", "Technical", "Women"],
        eligibility: "Girl student admitted in 1st year degree/diploma program. Family income less than ₹8 Lakhs per annum."
    },
    {
        id: "nsp",
        title: "National Scholarship Portal (NSP) Merit-cum-Means",
        description: "Provides financial assistance to poor and meritorious students belonging to minority communities to pursue professional/technical courses.",
        reward: "Up to ₹20,000 per annum + maintenance allowance",
        deadline: "30th November (Tentative)",
        category: "Merit Based",
        tags: ["Government", "Merit Based"],
        eligibility: "Admission based on competitive exam or minimum 50% marks in previous exam. Annual family income under ₹2.5 Lakhs."
    },
    {
        id: "women-techmakers",
        title: "Google Women Techmakers Scholarship",
        description: "Supports female computer science students globally. Selected scholars receive funding, mentorship, and professional bootcamps.",
        reward: "Approx. ₹1,50,000 ($2,000 USD equivalent) + Retreat invite",
        deadline: "May (Annually)",
        category: "Technical",
        tags: ["Technical", "Women", "Merit Based"],
        eligibility: "Identifies as female. Enrolled in Bachelor's in CS, CE, or related tech fields. Strong academic and leadership record."
    },
    {
        id: "aicte-swanath",
        title: "AICTE Swanath Scholarship Scheme",
        description: "Supports orphans, wards of parents deceased in COVID-19, and wards of Armed Forces/Central Paramilitary Forces personnel.",
        reward: "₹50,000 per annum",
        deadline: "31st October (Tentative)",
        category: "Government",
        tags: ["Government"],
        eligibility: "Technical education students in AICTE-approved colleges. Orphans, war-widows' children, or COVID-deceased parents' children."
    }
];

// Helper functions for data management
const DataStore = {
    getQuestions: () => ASSESSMENT_QUESTIONS,
    getCareers: () => CAREERS_DATA,
    getScholarships: () => SCHOLARSHIPS_DATA,
    
    // Auth & local storage utilities
    getCurrentUser: () => {
        return JSON.parse(localStorage.getItem('currentUser')) || null;
    },
    setCurrentUser: (user) => {
        localStorage.setItem('currentUser', JSON.stringify(user));
        // Add to users list if not present
        if (user) {
            let users = JSON.parse(localStorage.getItem('registeredUsers')) || [];
            const index = users.findIndex(u => u.email === user.email);
            if (index !== -1) {
                users[index] = user; // Update
            } else {
                users.push(user); // Insert new
            }
            localStorage.setItem('registeredUsers', JSON.stringify(users));
        }
    },
    logout: () => {
        localStorage.removeItem('currentUser');
        window.location.href = 'login.html';
    }
};

// Export variables or attach to window for global access
window.ASSESSMENT_QUESTIONS = ASSESSMENT_QUESTIONS;
window.CAREERS_DATA = CAREERS_DATA;
window.SCHOLARSHIPS_DATA = SCHOLARSHIPS_DATA;
window.DataStore = DataStore;
