import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Technology – Computer Science & Engineering",
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    period: "Aug 2023 – Present",
    grade: "CGPA: 8.32",
    gradeLabel: "CGPA",
    color: "border-indigo-500/40",
    dotColor: "bg-indigo-400",
    highlight: true,
  },
  {
    degree: "Intermediate (ISC)",
    institution: "Sacred Heart Convent School",
    location: "Chandausi, Uttar Pradesh",
    period: "Apr 2022 – Mar 2023",
    grade: "76.65%",
    gradeLabel: "Percentage",
    color: "border-violet-500/30",
    dotColor: "bg-violet-400",
    highlight: false,
  },
  {
    degree: "Matriculation (ICSE)",
    institution: "Sacred Heart Convent School",
    location: "Chandausi, Uttar Pradesh",
    period: "Apr 2020 – Mar 2021",
    grade: "86.60%",
    gradeLabel: "Percentage",
    color: "border-cyan-500/30",
    dotColor: "bg-cyan-400",
    highlight: false,
  },
];

const Education = () => {
  return (
    <section id="education" className="py-28 md:py-36 relative bg-[#050505]">
      <div className="container-width max-w-4xl mx-auto">
        <div className="mb-16">
          <span className="text-indigo-400 font-medium text-sm tracking-widest uppercase mb-4 block">Academic Background</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Education</h2>
          <p className="text-gray-400 max-w-2xl text-lg">Academic journey from school to university.</p>
        </div>

        <div className="relative border-l border-white/10 ml-4 pl-8 space-y-8">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className={`absolute -left-[41px] top-6 w-5 h-5 rounded-full bg-[#050505] border-2 ${edu.color} flex items-center justify-center`}>
                <div className={`w-1.5 h-1.5 rounded-full ${edu.dotColor}`} />
              </div>

              <div className={`bg-[#0a0a0a] border ${edu.color} rounded-2xl p-6 md:p-8 hover:border-opacity-70 transition-all`}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-3">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-black border border-white/10 rounded-xl flex items-center justify-center shrink-0">
                      <GraduationCap size={18} className="text-gray-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg leading-tight">{edu.degree}</h3>
                      <p className="text-gray-400 font-medium mt-0.5">{edu.institution}</p>
                    </div>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400 border border-white/5 mb-2">
                      <Calendar size={10} /> {edu.period}
                    </div>
                    <p className={`text-sm font-semibold ${edu.highlight ? 'text-indigo-400' : 'text-gray-300'}`}>
                      {edu.grade}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-gray-500 ml-14">
                  <MapPin size={12} /> {edu.location}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
