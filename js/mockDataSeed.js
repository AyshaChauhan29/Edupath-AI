// EduPath AI - Mock Data Seeding

(function() {
    const MOCK_USERS = [
        {
            name: "Aarav Sharma",
            email: "aarav@gmail.com",
            mobile: "9876543210",
            college: "Delhi Technological University",
            branch: "Computer Science",
            semester: 6,
            cgpa: 9.1,
            skills: ["Java", "Python", "SQL", "HTML", "CSS", "JavaScript"],
            careerGoal: "Software Developer",
            profileCompletion: 100,
            assessmentResult: {
                readinessScore: 84,
                categoryScores: {
                    "Aptitude": 80,
                    "Technology Interest": 90,
                    "Leadership": 75,
                    "Communication": 85,
                    "Government Career Interest": 20
                },
                careerMatches: {
                    "Software Developer": 92,
                    "AI Engineer": 78,
                    "Data Scientist": 70,
                    "Cyber Security": 65,
                    "Business Analyst": 60,
                    "Product Manager": 72,
                    "UPSC": 15,
                    "SSC CGL": 25
                },
                completedAt: "2026-06-20T14:32:00Z"
            }
        },
        {
            name: "Ananya Iyer",
            email: "ananya@gmail.com",
            mobile: "8765432109",
            college: "BMS College of Engineering",
            branch: "Information Science",
            semester: 6,
            cgpa: 8.8,
            skills: ["Python", "SQL", "Machine Learning", "Data Science", "MongoDB"],
            careerGoal: "Data Scientist",
            profileCompletion: 100,
            assessmentResult: {
                readinessScore: 78,
                categoryScores: {
                    "Aptitude": 75,
                    "Technology Interest": 95,
                    "Leadership": 60,
                    "Communication": 70,
                    "Government Career Interest": 30
                },
                careerMatches: {
                    "Software Developer": 70,
                    "AI Engineer": 88,
                    "Data Scientist": 91,
                    "Cyber Security": 55,
                    "Business Analyst": 65,
                    "Product Manager": 50,
                    "UPSC": 20,
                    "SSC CGL": 30
                },
                completedAt: "2026-06-21T09:15:00Z"
            }
        },
        {
            name: "Rohan Verma",
            email: "rohan@gmail.com",
            mobile: "7654321098",
            college: "Vellore Institute of Technology",
            branch: "Electronics & Communication",
            semester: 4,
            cgpa: 7.9,
            skills: ["Java", "SQL", "HTML", "CSS", "Leadership", "Communication"],
            careerGoal: "Product Manager",
            profileCompletion: 100,
            assessmentResult: {
                readinessScore: 82,
                categoryScores: {
                    "Aptitude": 70,
                    "Technology Interest": 65,
                    "Leadership": 95,
                    "Communication": 90,
                    "Government Career Interest": 40
                },
                careerMatches: {
                    "Software Developer": 60,
                    "AI Engineer": 45,
                    "Data Scientist": 50,
                    "Cyber Security": 55,
                    "Business Analyst": 85,
                    "Product Manager": 90,
                    "UPSC": 35,
                    "SSC CGL": 45
                },
                completedAt: "2026-06-19T11:45:00Z"
            }
        },
        {
            name: "Aditya Patil",
            email: "aditya@gmail.com",
            mobile: "9988776655",
            college: "COEP Technological University",
            branch: "Mechanical Engineering",
            semester: 8,
            cgpa: 8.2,
            skills: ["Leadership", "Communication", "SQL"],
            careerGoal: "UPSC",
            profileCompletion: 100,
            assessmentResult: {
                readinessScore: 88,
                categoryScores: {
                    "Aptitude": 85,
                    "Technology Interest": 40,
                    "Leadership": 90,
                    "Communication": 85,
                    "Government Career Interest": 95
                },
                careerMatches: {
                    "Software Developer": 30,
                    "AI Engineer": 25,
                    "Data Scientist": 35,
                    "Cyber Security": 40,
                    "Business Analyst": 60,
                    "Product Manager": 70,
                    "UPSC": 95,
                    "SSC CGL": 88
                },
                completedAt: "2026-06-22T08:20:00Z"
            }
        },
        {
            name: "Sanya Sen",
            email: "sanya@gmail.com",
            mobile: "8877665544",
            college: "Jadavpur University",
            branch: "Computer Science",
            semester: 8,
            cgpa: 9.4,
            skills: ["Python", "SQL", "Cyber Security", "Cloud Computing", "Java"],
            careerGoal: "Cyber Security Engineer",
            profileCompletion: 100,
            assessmentResult: {
                readinessScore: 86,
                categoryScores: {
                    "Aptitude": 90,
                    "Technology Interest": 95,
                    "Leadership": 70,
                    "Communication": 75,
                    "Government Career Interest": 10
                },
                careerMatches: {
                    "Software Developer": 85,
                    "AI Engineer": 75,
                    "Data Scientist": 65,
                    "Cyber Security": 94,
                    "Business Analyst": 55,
                    "Product Manager": 60,
                    "UPSC": 10,
                    "SSC CGL": 15
                },
                completedAt: "2026-06-22T10:05:00Z"
            }
        },
        {
            name: "Vikram Malhotra",
            email: "vikram@gmail.com",
            mobile: "7766554433",
            college: "BITS Pilani",
            branch: "Chemical Engineering",
            semester: 6,
            cgpa: 7.2,
            skills: ["Python", "SQL", "HTML", "CSS", "Communication"],
            careerGoal: "Business Analyst",
            profileCompletion: 100,
            assessmentResult: {
                readinessScore: 68,
                categoryScores: {
                    "Aptitude": 65,
                    "Technology Interest": 60,
                    "Leadership": 70,
                    "Communication": 80,
                    "Government Career Interest": 50
                },
                careerMatches: {
                    "Software Developer": 55,
                    "AI Engineer": 40,
                    "Data Scientist": 50,
                    "Cyber Security": 45,
                    "Business Analyst": 78,
                    "Product Manager": 68,
                    "UPSC": 45,
                    "SSC CGL": 55
                },
                completedAt: "2026-06-18T16:30:00Z"
            }
        }
    ];

    // Seed mock database if not already populated
    const seedMockData = () => {
        let users = localStorage.getItem('registeredUsers');
        if (!users || JSON.parse(users).length === 0) {
            localStorage.setItem('registeredUsers', JSON.stringify(MOCK_USERS));
            console.log("EduPath AI: Mock data seeded successfully.");
        }
    };

    seedMockData();
})();
