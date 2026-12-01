import { Project, Skill, Experience } from '../types';

export const DEFAULT_PROJECTS: Project[] = [
    {
        id: '1',
        title: 'CrowdPulse',
        shortDescription: 'AI Crowd Monitoring & Smart Event Analytics Platform — cloud-native backend with real-time dashboards, CI/CD, and full observability.',
        description: 'A cloud-native crowd analytics platform designed to process and monitor real-time crowd activity through scalable backend services and interactive dashboards. Built with Spring Boot and React.js, containerized with Docker and orchestrated with Kubernetes, with Jenkins CI/CD, Prometheus & Grafana observability, Spring Boot Actuator metrics, Redis caching, and MySQL persistent storage.',
        imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
        githubUrl: 'https://github.com/aviralgoel26',
        liveUrl: '',
        technologies: ['Spring Boot', 'React.js', 'Docker', 'Kubernetes', 'Jenkins', 'Prometheus', 'Grafana', 'MySQL', 'Redis'],
        tags: ['Cloud-Native', 'DevOps', 'Spring Boot'],
        featured: true,
        displayOrder: 1,
    },
    {
        id: '2',
        title: 'PetFull',
        shortDescription: 'Food Donation Matcher Platform — connects restaurants and households with NGOs and shelters using location-based matching algorithms.',
        description: 'A web-based food donation platform connecting food donors (restaurants, households) with recipients (NGOs, shelters). Implemented role-based access control (RBAC) for donor, recipient, and admin roles, RESTful CRUD operations, and Java-based matching algorithms based on location and food type, improving distribution efficiency by approximately 35%. Containerized with Docker and deployed on Render.',
        imageUrl: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80',
        githubUrl: 'https://github.com/aviralgoel26/petfull',
        liveUrl: 'https://petfull.onrender.com',
        technologies: ['Java', 'React.js', 'Tailwind CSS', 'MongoDB', 'Docker'],
        tags: ['Full Stack', 'REST APIs', 'Docker'],
        featured: true,
        displayOrder: 2,
    },
    {
        id: '3',
        title: 'Microservices Portfolio',
        shortDescription: 'Microservices-based personal portfolio — independent Spring Boot backend services with Docker Compose, REST APIs, and automated email delivery.',
        description: 'A microservices-based personal portfolio built using Spring Boot and React, designed to enable independent development and deployment of application services. Implements independent REST microservices for contact handling and automated email delivery, containerized with Docker and Docker Compose with a modular architecture for consistent deployment.',
        imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
        githubUrl: 'https://github.com/aviralgoel26/Portfolio_microservices',
        liveUrl: '',
        technologies: ['React.js', 'TypeScript', 'Spring Boot', 'REST APIs', 'Tailwind CSS', 'Docker', 'Docker Compose'],
        tags: ['Microservices', 'Cloud', 'Spring Boot'],
        featured: true,
        displayOrder: 3,
    }
];

export const DEFAULT_SKILLS: Skill[] = [
    // Programming Languages
    { id: '1', name: 'Java', category: 'Programming Languages', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg', proficiencyLevel: 90, displayOrder: 1, featured: true },
    { id: '2', name: 'Python', category: 'Programming Languages', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', proficiencyLevel: 75, displayOrder: 2, featured: false },
    { id: '3', name: 'C / C++', category: 'Programming Languages', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg', proficiencyLevel: 72, displayOrder: 3, featured: false },

    // Web Technologies
    { id: '4', name: 'HTML', category: 'Web Technologies', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', proficiencyLevel: 88, displayOrder: 4, featured: false },
    { id: '5', name: 'CSS', category: 'Web Technologies', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', proficiencyLevel: 85, displayOrder: 5, featured: false },
    { id: '6', name: 'REST APIs', category: 'Web Technologies', iconUrl: '', proficiencyLevel: 88, displayOrder: 6, featured: true },
    { id: '7', name: 'React.js', category: 'Web Technologies', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', proficiencyLevel: 82, displayOrder: 7, featured: true },
    { id: '8', name: 'Tailwind CSS', category: 'Web Technologies', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', proficiencyLevel: 80, displayOrder: 8, featured: false },

    // Frameworks & Backend
    { id: '9', name: 'Spring Boot', category: 'Frameworks & Backend', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg', proficiencyLevel: 88, displayOrder: 9, featured: true },
    { id: '10', name: 'JDBC', category: 'Frameworks & Backend', iconUrl: '', proficiencyLevel: 78, displayOrder: 10, featured: false },
    { id: '11', name: 'Microservices', category: 'Frameworks & Backend', iconUrl: '', proficiencyLevel: 82, displayOrder: 11, featured: true },
    { id: '12', name: 'WebSockets', category: 'Frameworks & Backend', iconUrl: '', proficiencyLevel: 72, displayOrder: 12, featured: false },

    // Databases & Caching
    { id: '13', name: 'MySQL', category: 'Databases & Caching', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', proficiencyLevel: 82, displayOrder: 13, featured: true },
    { id: '14', name: 'MongoDB', category: 'Databases & Caching', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', proficiencyLevel: 78, displayOrder: 14, featured: true },
    { id: '15', name: 'Redis', category: 'Databases & Caching', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', proficiencyLevel: 72, displayOrder: 15, featured: false },

    // DevOps & Cloud
    { id: '16', name: 'AWS', category: 'DevOps & Cloud', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg', proficiencyLevel: 65, displayOrder: 16, featured: false },
    { id: '17', name: 'Microsoft Azure', category: 'DevOps & Cloud', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg', proficiencyLevel: 65, displayOrder: 17, featured: false },
    { id: '18', name: 'Docker', category: 'DevOps & Cloud', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', proficiencyLevel: 82, displayOrder: 18, featured: true },
    { id: '19', name: 'Git / GitHub', category: 'DevOps & Cloud', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', proficiencyLevel: 85, displayOrder: 19, featured: true },
    { id: '20', name: 'Kubernetes', category: 'DevOps & Cloud', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', proficiencyLevel: 68, displayOrder: 20, featured: false },
    { id: '21', name: 'Jenkins', category: 'DevOps & Cloud', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg', proficiencyLevel: 68, displayOrder: 21, featured: false },
    { id: '22', name: 'Prometheus', category: 'DevOps & Cloud', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prometheus/prometheus-original.svg', proficiencyLevel: 65, displayOrder: 22, featured: false },
    { id: '23', name: 'Grafana', category: 'DevOps & Cloud', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg', proficiencyLevel: 65, displayOrder: 23, featured: false },
    { id: '24', name: 'Docker Hub', category: 'DevOps & Cloud', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-plain.svg', proficiencyLevel: 75, displayOrder: 24, featured: false },

    // Core Computer Science & Tools
    { id: '25', name: 'Data Structures & Algorithms', category: 'Core Computer Science & Tools', iconUrl: '', proficiencyLevel: 85, displayOrder: 25, featured: true },
    { id: '26', name: 'Object-Oriented Programming', category: 'Core Computer Science & Tools', iconUrl: '', proficiencyLevel: 82, displayOrder: 26, featured: true },
    { id: '27', name: 'Operating System Concepts', category: 'Core Computer Science & Tools', iconUrl: '', proficiencyLevel: 78, displayOrder: 27, featured: false },
    { id: '28', name: 'Multithreading', category: 'Core Computer Science & Tools', iconUrl: '', proficiencyLevel: 75, displayOrder: 28, featured: false },
    { id: '29', name: 'Postman', category: 'Core Computer Science & Tools', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg', proficiencyLevel: 85, displayOrder: 29, featured: false },
    { id: '30', name: 'VS Code', category: 'Core Computer Science & Tools', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg', proficiencyLevel: 85, displayOrder: 30, featured: false },
    { id: '31', name: 'IntelliJ IDEA', category: 'Core Computer Science & Tools', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg', proficiencyLevel: 85, displayOrder: 31, featured: false },
];

export const DEFAULT_EXPERIENCES: Experience[] = [
    {
        id: '1',
        company: 'STEPS Management Services Pvt. Ltd.',
        role: 'Freelance Software Developer',
        location: 'India (Remote)',
        startDate: 'July 2026',
        endDate: '',
        current: true,
        description: 'Assigned by STEPS Training Academy to design and develop a production-oriented Document Automation Platform (DAP). Engineered a full-stack system capable of processing Word and Excel templates with dynamic data injection and batch document generation workflows.',
        highlights: [
            'Developed Spring Boot REST APIs to process Word and Excel templates using Apache POI',
            'Implemented dynamic placeholder replacement, company logo insertion, and customized document generation',
            'Supported individual and batch document generation workflows for enterprise use cases',
            'Integrated MongoDB Atlas with GridFS for persistent template storage at scale',
            'Developed a React.js + Vite frontend integrated with a cloud-hosted backend on Render',
            'Deployed frontend on Vercel, backend on Render; full CI/CD managed via Git/GitHub'
        ],
        companyLogoUrl: '',
        displayOrder: 1
    }
];
