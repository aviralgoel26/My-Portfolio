import { motion } from 'framer-motion';
import { Star, Code, Users, Trophy } from 'lucide-react';

const achievements = [
  {
    icon: Star,
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
    border: 'border-yellow-400/20',
    title: '5 Stars in Java',
    subtitle: 'HackerRank',
    description: 'Achieved 5-star rating in Java on HackerRank, demonstrating strong command of the language across problem-solving challenges.',
  },
  {
    icon: Trophy,
    color: 'text-orange-400',
    bg: 'bg-orange-400/10',
    border: 'border-orange-400/20',
    title: '4 Stars in Problem Solving',
    subtitle: 'HackerRank',
    description: 'Earned 4-star rating in Problem Solving on HackerRank, reflecting consistent performance in algorithmic challenges.',
  },
  {
    icon: Code,
    color: 'text-indigo-400',
    bg: 'bg-indigo-400/10',
    border: 'border-indigo-400/20',
    title: '600+ DSA Problems',
    subtitle: 'LeetCode & GeeksforGeeks',
    description: 'Solved 600+ Data Structures and Algorithms problems across LeetCode and GeeksforGeeks, covering arrays, trees, graphs, DP, and more.',
  },
  {
    icon: Users,
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
    border: 'border-emerald-400/20',
    title: 'Community Tech Training',
    subtitle: 'STEM Outreach Initiative',
    description: 'Organized and led technology training sessions for underprivileged students, encouraging STEM education and basic computer literacy.',
  },
];

const stats = [
  { label: 'Java HackerRank', value: '5 ★' },
  { label: 'Problem Solving HackerRank', value: '4 ★' },
  { label: 'DSA Problems Solved', value: '600+' },
  { label: 'Coding Platforms', value: 'LC + GFG' },
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-28 md:py-36 relative bg-[#050505]">
      <div className="container-width max-w-6xl mx-auto">
        <div className="mb-16">
          <span className="text-indigo-400 font-medium text-sm tracking-widest uppercase mb-4 block">Milestones</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Achievements</h2>
          <p className="text-gray-400 max-w-2xl text-lg">Competitive programming performance and community contributions.</p>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 text-center hover:border-white/10 transition-colors">
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Achievement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className={`bg-[#0a0a0a] border ${item.border} rounded-2xl p-6 hover:border-opacity-40 transition-all group`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${item.bg} shrink-0`}>
                  <item.icon size={22} className={item.color} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg leading-tight">{item.title}</h3>
                  <p className={`text-sm font-medium mb-2 ${item.color}`}>{item.subtitle}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
