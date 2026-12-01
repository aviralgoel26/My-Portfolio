import { motion } from "framer-motion";
import { Server, Cloud, Code2, Layers } from "lucide-react";

const highlights = [
  { icon: Code2, label: "Java & Spring Boot", color: "text-orange-400", bg: "bg-orange-400/10" },
  { icon: Server, label: "Backend & REST APIs", color: "text-indigo-400", bg: "bg-indigo-400/10" },
  { icon: Cloud, label: "Docker & Kubernetes", color: "text-cyan-400", bg: "bg-cyan-400/10" },
  { icon: Layers, label: "Microservices Design", color: "text-violet-400", bg: "bg-violet-400/10" },
];

const About = () => {
  return (
    <section id="about" className="py-28 md:py-36 relative">
      <div className="container-width max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Visual panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-sm mx-auto lg:mx-0 rounded-3xl overflow-hidden bg-[#0a0a0a] border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-violet-500/5" />
              <div className="h-full flex flex-col items-center justify-center p-10 text-center">
                <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-indigo-500/30 mb-6 bg-[#111]">
                  <img
                    src="/profile-photo.png"
                    alt="Aviral Goel"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">Aviral Goel</h3>
                <p className="text-gray-400 text-sm mb-6">CSE @ Lovely Professional University</p>
                <div className="w-full space-y-2.5">
                  {[
                    { label: "CGPA", value: "8.32 / 10" },
                    { label: "Problems Solved", value: "600+" },
                    { label: "HackerRank Java", value: "5 ★" },
                  ].map((stat) => (
                    <div key={stat.label} className="flex justify-between text-sm px-3 py-2 bg-white/5 rounded-lg">
                      <span className="text-gray-500">{stat.label}</span>
                      <span className="text-white font-medium">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="text-indigo-400 font-medium text-sm tracking-widest uppercase mb-4 block">
              About Me
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight">
              Building backend systems that{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
                actually work in production
              </span>
            </h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I'm a Computer Science and Engineering student at Lovely Professional University with a strong 
                interest in backend development and software engineering. I focus on building real applications 
                rather than just learning concepts — from REST APIs to containerized microservices.
              </p>
              <p>
                My hands-on experience covers Spring Boot backends, MySQL and MongoDB databases, Redis caching,
                and distributed systems design. I've worked with Docker, Kubernetes, Jenkins CI/CD, and 
                monitoring tools like Prometheus and Grafana in real project contexts.
              </p>
              <p>
                I enjoy solving real-world engineering problems, and I continuously learn by building — 
                not just reading. Every project I take on is an opportunity to implement something new 
                and understand it deeply.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-colors"
                >
                  <div className={`p-2 rounded-lg ${item.bg}`}>
                    <item.icon size={18} className={item.color} />
                  </div>
                  <span className="font-medium text-sm text-gray-300">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
