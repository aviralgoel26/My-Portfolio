package com.portfolio.content;

import com.portfolio.content.model.Experience;
import com.portfolio.content.model.Project;
import com.portfolio.content.model.Skill;
import com.portfolio.content.repository.ExperienceRepository;
import com.portfolio.content.repository.ProjectRepository;
import com.portfolio.content.repository.SkillRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final ProjectRepository projectRepository;
    private final SkillRepository skillRepository;
    private final ExperienceRepository experienceRepository;

    @Override
    public void run(String... args) {
        seedProjects();
        seedSkills();
        seedExperiences();
    }

    private void seedProjects() {
        if (projectRepository.count() > 0) {
            log.info("Projects already seeded, skipping.");
            return;
        }
        log.info("Seeding projects...");
        List<Project> projects = List.of(
            Project.builder()
                .title("CrowdPulse")
                .shortDescription("AI Crowd Monitoring & Smart Event Analytics Platform — cloud-native backend with real-time dashboards, CI/CD, and full observability.")
                .description("A cloud-native crowd analytics platform designed to process and monitor real-time crowd activity through scalable backend services and interactive dashboards. Designed with Spring Boot and React.js; containerized with Docker and orchestrated on Kubernetes; automated CI/CD via Jenkins; observability with Prometheus, Grafana, and Spring Boot Actuator; Redis caching and MySQL persistence.")
                .imageUrl("https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80")
                .githubUrl("https://github.com/aviralgoel26")
                .liveUrl("")
                .technologies(List.of("Spring Boot", "React.js", "Docker", "Kubernetes", "Jenkins", "Prometheus", "Grafana", "MySQL", "Redis"))
                .tags(List.of("Cloud-Native", "DevOps", "Spring Boot"))
                .featured(true)
                .displayOrder(1)
                .build(),
            Project.builder()
                .title("PetFull")
                .shortDescription("Food Donation Matcher Platform — connects restaurants and households with NGOs and shelters using location-based matching algorithms.")
                .description("A web-based food donation platform connecting food donors (restaurants, households) with recipients (NGOs, shelters). Implemented role-based access control (RBAC) for donor, recipient, and admin roles, RESTful CRUD operations, and Java-based matching algorithms based on location and food type — improving distribution efficiency by approximately 35%. Containerized with Docker and deployed on Render.")
                .imageUrl("https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80")
                .githubUrl("https://github.com/aviralgoel26/petfull")
                .liveUrl("https://petfull.onrender.com")
                .technologies(List.of("Java", "React.js", "Tailwind CSS", "MongoDB", "Docker"))
                .tags(List.of("Full Stack", "REST APIs", "Docker"))
                .featured(true)
                .displayOrder(2)
                .build(),
            Project.builder()
                .title("Microservices Portfolio")
                .shortDescription("Microservices-based personal portfolio — independent Spring Boot backend services with Docker Compose, REST APIs, and automated email delivery.")
                .description("A microservices-based personal portfolio built using Spring Boot and React, designed to enable independent development and deployment of application services. Implements independent REST microservices for contact handling and automated email delivery, containerized using Docker and Docker Compose with a modular architecture for consistent deployment.")
                .imageUrl("https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80")
                .githubUrl("https://github.com/aviralgoel26/Portfolio_microservices")
                .liveUrl("")
                .technologies(List.of("React.js", "TypeScript", "Spring Boot", "REST APIs", "Tailwind CSS", "Docker", "Docker Compose"))
                .tags(List.of("Microservices", "Cloud", "Spring Boot"))
                .featured(true)
                .displayOrder(3)
                .build()
        );
        projectRepository.saveAll(projects);
        log.info("Seeded {} projects.", projects.size());
    }

    private void seedSkills() {
        if (skillRepository.count() > 0) {
            log.info("Skills already seeded, skipping.");
            return;
        }
        log.info("Seeding skills...");
        List<Skill> skills = List.of(
            // Programming Languages
            Skill.builder().name("Java").category("Programming Languages").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg").proficiencyLevel(90).displayOrder(1).featured(true).build(),
            Skill.builder().name("Python").category("Programming Languages").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg").proficiencyLevel(75).displayOrder(2).featured(false).build(),
            Skill.builder().name("C / C++").category("Programming Languages").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg").proficiencyLevel(72).displayOrder(3).featured(false).build(),
            // Web Technologies
            Skill.builder().name("HTML").category("Web Technologies").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg").proficiencyLevel(88).displayOrder(4).featured(false).build(),
            Skill.builder().name("CSS").category("Web Technologies").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg").proficiencyLevel(85).displayOrder(5).featured(false).build(),
            Skill.builder().name("REST APIs").category("Web Technologies").iconUrl("").proficiencyLevel(88).displayOrder(6).featured(true).build(),
            Skill.builder().name("React.js").category("Web Technologies").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg").proficiencyLevel(82).displayOrder(7).featured(true).build(),
            Skill.builder().name("Tailwind CSS").category("Web Technologies").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg").proficiencyLevel(80).displayOrder(8).featured(false).build(),
            // Frameworks & Backend
            Skill.builder().name("Spring Boot").category("Frameworks & Backend").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg").proficiencyLevel(88).displayOrder(9).featured(true).build(),
            Skill.builder().name("JDBC").category("Frameworks & Backend").iconUrl("").proficiencyLevel(78).displayOrder(10).featured(false).build(),
            Skill.builder().name("Microservices").category("Frameworks & Backend").iconUrl("").proficiencyLevel(82).displayOrder(11).featured(true).build(),
            Skill.builder().name("WebSockets").category("Frameworks & Backend").iconUrl("").proficiencyLevel(72).displayOrder(12).featured(false).build(),
            // Databases & Caching
            Skill.builder().name("MySQL").category("Databases & Caching").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg").proficiencyLevel(82).displayOrder(13).featured(true).build(),
            Skill.builder().name("MongoDB").category("Databases & Caching").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg").proficiencyLevel(78).displayOrder(14).featured(true).build(),
            Skill.builder().name("Redis").category("Databases & Caching").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg").proficiencyLevel(72).displayOrder(15).featured(false).build(),
            // DevOps & Cloud
            Skill.builder().name("AWS").category("DevOps & Cloud").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg").proficiencyLevel(65).displayOrder(16).featured(false).build(),
            Skill.builder().name("Microsoft Azure").category("DevOps & Cloud").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg").proficiencyLevel(65).displayOrder(17).featured(false).build(),
            Skill.builder().name("Docker").category("DevOps & Cloud").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg").proficiencyLevel(82).displayOrder(18).featured(true).build(),
            Skill.builder().name("Git / GitHub").category("DevOps & Cloud").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg").proficiencyLevel(85).displayOrder(19).featured(true).build(),
            Skill.builder().name("Kubernetes").category("DevOps & Cloud").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg").proficiencyLevel(68).displayOrder(20).featured(false).build(),
            Skill.builder().name("Jenkins").category("DevOps & Cloud").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg").proficiencyLevel(68).displayOrder(21).featured(false).build(),
            Skill.builder().name("Prometheus").category("DevOps & Cloud").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prometheus/prometheus-original.svg").proficiencyLevel(65).displayOrder(22).featured(false).build(),
            Skill.builder().name("Grafana").category("DevOps & Cloud").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg").proficiencyLevel(65).displayOrder(23).featured(false).build(),
            Skill.builder().name("Docker Hub").category("DevOps & Cloud").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-plain.svg").proficiencyLevel(75).displayOrder(24).featured(false).build(),
            // Core Computer Science & Tools
            Skill.builder().name("Data Structures & Algorithms").category("Core Computer Science & Tools").iconUrl("").proficiencyLevel(85).displayOrder(25).featured(true).build(),
            Skill.builder().name("Object-Oriented Programming").category("Core Computer Science & Tools").iconUrl("").proficiencyLevel(82).displayOrder(26).featured(true).build(),
            Skill.builder().name("Operating System Concepts").category("Core Computer Science & Tools").iconUrl("").proficiencyLevel(78).displayOrder(27).featured(false).build(),
            Skill.builder().name("Multithreading").category("Core Computer Science & Tools").iconUrl("").proficiencyLevel(75).displayOrder(28).featured(false).build(),
            Skill.builder().name("Postman").category("Core Computer Science & Tools").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg").proficiencyLevel(85).displayOrder(29).featured(false).build(),
            Skill.builder().name("VS Code").category("Core Computer Science & Tools").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg").proficiencyLevel(85).displayOrder(30).featured(false).build(),
            Skill.builder().name("IntelliJ IDEA").category("Core Computer Science & Tools").iconUrl("https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg").proficiencyLevel(85).displayOrder(31).featured(false).build()
        );
        skillRepository.saveAll(skills);
        log.info("Seeded {} skills.", skills.size());
    }

    private void seedExperiences() {
        if (experienceRepository.count() > 0) {
            log.info("Experiences already seeded, skipping.");
            return;
        }
        log.info("Seeding experiences...");
        List<Experience> experiences = List.of(
            Experience.builder()
                .company("STEPS Management Services Pvt. Ltd.")
                .role("Freelance Software Developer")
                .location("India (Remote)")
                .startDate("July 2026")
                .endDate("")
                .current(true)
                .description("Assigned by STEPS Training Academy to design and develop a production-oriented Document Automation Platform (DAP). Engineered a full-stack system capable of processing Word and Excel templates with dynamic data injection and batch document generation workflows.")
                .highlights(List.of(
                    "Developed Spring Boot REST APIs to process Word and Excel templates using Apache POI",
                    "Implemented dynamic placeholder replacement, company logo insertion, and customized document generation",
                    "Supported individual and batch document generation workflows for enterprise use cases",
                    "Integrated MongoDB Atlas with GridFS for persistent template storage at scale",
                    "Developed a React.js + Vite frontend integrated with a cloud-hosted backend on Render",
                    "Deployed frontend on Vercel, backend on Render; full CI/CD managed via Git/GitHub"
                ))
                .companyLogoUrl("")
                .displayOrder(1)
                .build()
        );
        experienceRepository.saveAll(experiences);
        log.info("Seeded {} experiences.", experiences.size());
    }
}
