import { useState, useEffect } from 'react';
import api from '../../api/axiosInstance';
import { Project } from '../../types';
import { DEFAULT_PROJECTS } from '../../data/defaultData';
import { ExternalLink, Github, Calendar, ChevronDown, ChevronUp } from 'lucide-react';

const PROJECT_META: Record<string, { duration: string; subtitle: string; contributions: string[] }> = {
  CrowdPulse: {
    duration: 'Apr 2026 – May 2026',
    subtitle: 'AI Crowd Monitoring & Smart Event Analytics Platform',
    contributions: [
      'Designed the platform using Spring Boot and React.js',
      'Integrated Docker and Kubernetes for containerization and orchestration',
      'Implemented Jenkins-based CI/CD workflows',
      'Integrated Prometheus, Grafana, and Spring Boot Actuator for observability',
      'Implemented Redis caching and MySQL for persistent data storage',
    ],
  },
  PetFull: {
    duration: 'Mar 2026 – Apr 2026',
    subtitle: 'Food Donation Matcher Platform',
    contributions: [
      'Implemented role-based access control (RBAC) for donor, recipient, and admin roles',
      'Developed RESTful CRUD operations for food donation management',
      'Built Java matching algorithms based on location and food type (~35% efficiency improvement)',
      'Containerized the backend with Docker and deployed on Render',
    ],
  },
  'Microservices Portfolio': {
    duration: 'Oct 2025 – Jan 2026',
    subtitle: 'Microservices-Based Personal Portfolio',
    contributions: [
      'Built modular independent backend services using Spring Boot and React.js',
      'Developed REST microservices for contact handling and automated email delivery',
      'Containerized frontend and backend services with Docker and Docker Compose',
    ],
  },
};

const Projects = () => {
    const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
    const [filter, setFilter] = useState('All');
    const [expandedId, setExpandedId] = useState<string | null>(null);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const res = await api.get('/content/projects');
                const data = Array.isArray(res.data) ? res.data : [];
                if (data.length > 0) setProjects(data);
            } catch (error) {
                // fallback to DEFAULT_PROJECTS
            }
        };
        fetchProjects();
    }, []);

    const tags = ['All', ...Array.from(new Set(projects.flatMap(p => p.tags || [])))];
    const filteredProjects = filter === 'All'
        ? projects
        : projects.filter(p => (p.tags || []).includes(filter));

    return (
        <section id="projects" className="py-28 md:py-36 relative bg-[#050505]">
            <div className="container-width max-w-6xl mx-auto">
                <div className="mb-16 md:flex justify-between items-end gap-6">
                    <div>
                        <span className="text-indigo-400 font-medium text-sm tracking-widest uppercase mb-4 block">What I've Built</span>
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Featured Projects</h2>
                        <p className="text-gray-400 max-w-2xl text-lg">Real applications built with backend systems, cloud technologies, and modern tooling.</p>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-8 md:mt-0 shrink-0">
                        {tags.map(tag => (
                            <button
                                key={tag}
                                onClick={() => setFilter(tag)}
                                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                                    filter === tag
                                    ? 'bg-indigo-500 text-white'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
                                }`}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProjects.map((project) => {
                        const key = project.id || project.title;
                        const meta = PROJECT_META[project.title];
                        const techs = project.technologies || [];
                        const isExpanded = expandedId === key;

                        return (
                            <div
                                key={key}
                                className="group bg-[#0a0a0a] border border-white/5 rounded-2xl overflow-hidden hover:border-white/15 transition-all hover:shadow-2xl hover:shadow-black/40 flex flex-col"
                            >
                                {/* Project image */}
                                <div className="aspect-video overflow-hidden relative bg-black">
                                    <img
                                        src={project.imageUrl}
                                        alt={project.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                                    {meta?.duration && (
                                        <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-black/70 backdrop-blur-sm border border-white/10 rounded-full text-xs text-gray-300">
                                            <Calendar size={10} />
                                            {meta.duration}
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {(isExpanded ? techs : techs.slice(0, 4)).map(tech => (
                                            <span key={tech} className="text-xs font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full">
                                                {tech}
                                            </span>
                                        ))}
                                        {!isExpanded && techs.length > 4 && (
                                            <button
                                                type="button"
                                                onClick={() => setExpandedId(key)}
                                                className="text-xs text-gray-500 hover:text-gray-300 px-2 py-0.5 transition-colors"
                                            >
                                                +{techs.length - 4} more
                                            </button>
                                        )}
                                    </div>

                                    <h3 className="text-lg font-bold text-white mb-1 leading-tight">{project.title}</h3>
                                    {meta?.subtitle && (
                                        <p className="text-xs text-indigo-400/90 font-medium mb-2.5">{meta.subtitle}</p>
                                    )}
                                    <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-4">
                                        {project.shortDescription}
                                    </p>

                                    {isExpanded && (
                                        <div className="mb-4 pt-3 border-t border-white/5 space-y-2">
                                            {meta?.contributions ? (
                                                <ul className="space-y-1.5">
                                                    {meta.contributions.map((item) => (
                                                        <li key={item} className="flex items-start text-xs text-gray-300">
                                                            <span className="text-indigo-400 mr-2 mt-0.5 shrink-0">▸</span>
                                                            <span>{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : (
                                                <p className="text-xs text-gray-400 leading-relaxed">{project.description}</p>
                                            )}
                                        </div>
                                    )}

                                    {/* Links */}
                                    <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-4">
                                            {project.githubUrl && (
                                                <a
                                                    href={project.githubUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors font-medium"
                                                >
                                                    <Github size={15} /> GitHub
                                                </a>
                                            )}
                                            {project.liveUrl && (
                                                <a
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-indigo-400 transition-colors font-medium"
                                                >
                                                    <ExternalLink size={15} /> Live Demo
                                                </a>
                                            )}
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => setExpandedId(isExpanded ? null : key)}
                                            className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-gray-300 transition-colors"
                                        >
                                            {isExpanded ? (
                                                <>Less <ChevronUp size={13} /></>
                                            ) : (
                                                <>Details <ChevronDown size={13} /></>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Projects;
