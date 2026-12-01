import { useState, useEffect } from 'react';
import api from '../../api/axiosInstance';
import { Skill } from '../../types';
import { DEFAULT_SKILLS } from '../../data/defaultData';

const CATEGORY_META: Record<string, { emoji: string; color: string; border: string }> = {
  'Programming Languages':         { emoji: '⟨/⟩', color: 'text-orange-400',  border: 'border-orange-400/20' },
  'Languages':                     { emoji: '⟨/⟩', color: 'text-orange-400',  border: 'border-orange-400/20' },
  'Web Technologies':              { emoji: '🌐',  color: 'text-cyan-400',    border: 'border-cyan-400/20' },
  'Frameworks & Backend':          { emoji: '⚙',   color: 'text-indigo-400',  border: 'border-indigo-400/20' },
  'Databases & Caching':           { emoji: '🗄',  color: 'text-emerald-400', border: 'border-emerald-400/20' },
  'DevOps & Cloud':                { emoji: '☁',   color: 'text-violet-400',  border: 'border-violet-400/20' },
  'Core Computer Science & Tools': { emoji: '🔬',  color: 'text-pink-400',    border: 'border-pink-400/20' },
  'Core CS & Tools':               { emoji: '🔬',  color: 'text-pink-400',    border: 'border-pink-400/20' },
};

const Skills = () => {
    const [skills, setSkills] = useState<Skill[]>(DEFAULT_SKILLS);

    useEffect(() => {
        const fetchSkills = async () => {
            try {
                const res = await api.get('/content/skills');
                const data = Array.isArray(res.data) ? res.data : [];
                if (data.length > 0) setSkills(data);
            } catch (error) {
                // fallback to DEFAULT_SKILLS
            }
        };
        fetchSkills();
    }, []);

    const groupedSkills = (skills || []).reduce((acc, skill) => {
        const cat = skill.category || 'Other';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(skill);
        return acc;
    }, {} as Record<string, Skill[]>);

    return (
        <section id="skills" className="py-28 md:py-36 relative">
            <div className="container-width max-w-6xl mx-auto">
                <div className="mb-16">
                    <span className="text-indigo-400 font-medium text-sm tracking-widest uppercase mb-4 block">What I Work With</span>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Technical Skills</h2>
                    <p className="text-gray-400 max-w-2xl text-lg">Technologies and tools I've used to build real applications.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Object.keys(groupedSkills).map((category) => {
                        const meta = CATEGORY_META[category] || { emoji: '◈', color: 'text-gray-400', border: 'border-white/10' };
                        return (
                            <div
                                key={category}
                                className={`bg-[#0a0a0a] border ${meta.border} rounded-2xl p-6 hover:border-opacity-50 transition-all`}
                            >
                                <div className="flex items-center gap-3 mb-5">
                                    <span className={`text-lg font-bold ${meta.color}`}>{meta.emoji}</span>
                                    <h3 className={`text-base font-semibold ${meta.color}`}>{category}</h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {groupedSkills[category].map((skill) => (
                                        <div
                                            key={skill.id || skill.name}
                                            className="flex items-center gap-2 px-3 py-1.5 bg-white/[0.04] border border-white/10 rounded-full text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                                        >
                                            {skill.iconUrl && (
                                                <img
                                                    src={skill.iconUrl}
                                                    alt={skill.name}
                                                    loading="lazy"
                                                    className="w-4 h-4 object-contain opacity-80"
                                                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                                />
                                            )}
                                            <span>{skill.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Professional Skills */}
                <div className="mt-8 bg-[#0a0a0a] border border-white/5 rounded-2xl p-6">
                    <h3 className="text-base font-semibold text-gray-300 mb-4">Professional Skills</h3>
                    <div className="flex flex-wrap gap-2">
                        {['Problem Solving', 'Team Collaboration', 'Leadership', 'Adaptability', 'Agile Mindset', 'Diligence'].map(s => (
                            <span key={s} className="px-3 py-1.5 bg-white/[0.04] border border-white/10 rounded-full text-sm text-gray-400">
                                {s}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
