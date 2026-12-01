import { useState, useEffect } from 'react';
import api from '../../api/axiosInstance';
import { Experience as ExperienceType } from '../../types';
import { DEFAULT_EXPERIENCES } from '../../data/defaultData';
import { Briefcase } from 'lucide-react';

const Experience = () => {
    const [experiences, setExperiences] = useState<ExperienceType[]>(DEFAULT_EXPERIENCES);

    useEffect(() => {
        const fetchExp = async () => {
            try {
                const res = await api.get('/content/experiences');
                const data = Array.isArray(res.data) ? res.data : [];
                if (data.length > 0) setExperiences(data);
            } catch (error) {
                // fallback to DEFAULT_EXPERIENCES
            }
        };
        fetchExp();
    }, []);

    return (
        <section id="experience" className="py-28 md:py-36 relative">
            <div className="container-width max-w-4xl mx-auto">
                <div className="mb-16">
                    <span className="text-indigo-400 font-medium text-sm tracking-widest uppercase mb-4 block">Professional Journey</span>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Experience</h2>
                    <p className="text-gray-400 max-w-2xl text-lg">Production-oriented engineering work and software development.</p>
                </div>

                <div className="relative border-l border-white/10 ml-4 pl-8 space-y-10">
                    {experiences.map((exp) => {
                        const isDap = exp.company?.toLowerCase().includes('steps') || exp.description?.includes('Document Automation Platform');
                        const highlights = exp.highlights || [];
                        return (
                            <div key={exp.id || exp.company} className="relative group">
                                {/* Timeline node */}
                                <div className="absolute -left-[41px] top-6 w-5 h-5 rounded-full bg-[#09090b] border-2 border-indigo-500/60 group-hover:border-indigo-400 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.4)] transition-all flex items-center justify-center">
                                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                                </div>

                                <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 md:p-8 hover:border-white/10 transition-all hover:shadow-xl hover:shadow-black/30">
                                    {/* Header */}
                                    <div className="flex flex-col md:flex-row md:items-start justify-between mb-5">
                                        <div className="flex items-start mb-4 md:mb-0">
                                            <div className="w-12 h-12 bg-black border border-white/10 rounded-xl flex items-center justify-center mr-4 shrink-0">
                                                <Briefcase className="w-5 h-5 text-indigo-400" />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                                <p className="text-indigo-400 font-medium mt-0.5">
                                                    {exp.company}
                                                    {exp.location && (
                                                        <>
                                                            <span className="text-gray-600 mx-2">·</span>
                                                            <span className="text-gray-500">{exp.location}</span>
                                                        </>
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="inline-flex items-center px-3 py-1 bg-indigo-500/10 text-indigo-300 rounded-full text-sm border border-indigo-500/20 whitespace-nowrap self-start">
                                            {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                                            {exp.current && (
                                                <span className="ml-2 w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                                            )}
                                        </div>
                                    </div>

                                    {isDap && (
                                        <div className="mb-5 px-4 py-3 rounded-xl bg-indigo-500/5 border border-indigo-500/15">
                                            <p className="text-xs text-indigo-400 font-semibold uppercase tracking-wider mb-1">Featured Project</p>
                                            <p className="text-sm text-gray-300 font-medium">Document Automation Platform (DAP)</p>
                                        </div>
                                    )}

                                    <p className="text-gray-400 leading-relaxed mb-5">
                                        {exp.description}
                                    </p>

                                    {highlights.length > 0 && (
                                        <ul className="space-y-2.5">
                                            {highlights.map((highlight, idx) => (
                                                <li key={idx} className="flex items-start text-sm text-gray-300">
                                                    <span className="text-indigo-400 mr-3 mt-0.5 shrink-0">▸</span>
                                                    <span className="leading-relaxed">{highlight}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {isDap && (
                                        <div className="mt-6 pt-5 border-t border-white/5">
                                            <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">Technology Stack</p>
                                            <div className="flex flex-wrap gap-2">
                                                {['Java', 'Spring Boot', 'React.js', 'MongoDB', 'GridFS', 'Apache POI', 'REST APIs', 'Vercel', 'Render', 'Git/GitHub'].map(tech => (
                                                    <span key={tech} className="text-xs font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Experience;
