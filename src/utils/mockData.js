export const students = [
    { id: 1, name: "Rahul Sharma", branch: "CSE", cgpa: 8.5, skills: ["React", "Node.js", "Python"], status: "Eligible", locked: true },
    { id: 2, name: "Priya Patel", branch: "IT", cgpa: 7.8, skills: ["Java", "SQL"], status: "Eligible", locked: true },
    { id: 3, name: "Amit Singh", branch: "ECE", cgpa: 6.9, skills: ["C++", "Embedded"], status: "Not Eligible", locked: true },
    { id: 4, name: "Sneha Gupta", branch: "CSE", cgpa: 9.2, skills: ["AI/ML", "Python", "TensorFlow"], status: "Eligible", locked: true },
    { id: 5, name: "Vikram Malhotra", branch: "MECH", cgpa: 7.5, skills: ["AutoCAD", "SolidWorks"], status: "Eligible", locked: false },
    { id: 6, name: "Anjali Rao", branch: "CSE", cgpa: 8.1, skills: ["Web Dev", "Figma"], status: "Eligible", locked: true },
    { id: 7, name: "Rohit Verma", branch: "IT", cgpa: 6.5, skills: ["Networking", "Linux"], status: "Not Eligible", locked: true },
    { id: 8, name: "Kavita Das", branch: "ECE", cgpa: 7.2, skills: ["IoT", "Arduino"], status: "Eligible", locked: true },
];

export const notices = [
    { id: 1, title: "TCS Recruitment Drive", date: "2023-10-25", content: "TCS will be visiting our campus on 30th Oct. Eligibility: 7.0+ CGPA." },
    { id: 2, title: "Resume Workshop", date: "2023-10-28", content: "Mandatory resume building workshop for all final year students." },
    { id: 3, title: "Infosys Results Declared", date: "2023-11-01", content: "Check the attached list for selected students." },
    { id: 4, title: "Wipro Hiring", date: "2023-11-05", content: "Wipro hiring for Project Engineer role. Apply by 10th Nov." },
];

export const jobs = [
    { id: 1, company: "Google", role: "Software Engineer", package: "12 LPA", eligibility: "CSE/IT, 8.0+ CGPA", deadline: "2023-11-10" },
    { id: 2, company: "Microsoft", role: "SDE I", package: "14 LPA", eligibility: "All Branches, 7.5+ CGPA", deadline: "2023-11-15" },
    { id: 3, company: "Accenture", role: "System Analyst", package: "6 LPA", eligibility: "Any Branch, 6.5+ CGPA", deadline: "2023-11-20" },
    { id: 4, company: "Capgemini", role: "Analyst", package: "4.5 LPA", eligibility: "All Branches, 6.0+ CGPA", deadline: "2023-11-25" },
];

export const stats = {
    totalStudents: 1200,
    placedStudents: 450,
    companiesVisited: 25,
    avgPackage: "6.5 LPA"
};
