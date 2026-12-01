import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Social Networks",
    issuer: "NPTEL – IIT Madras",
    date: "November 2025",
    icon: "🎓",
    description: "Network analysis, graph theory, and social network modeling concepts.",
    link: "",
  },
  {
    title: "Introduction to Hardware and Operating Systems",
    issuer: "IBM",
    date: "December 2024",
    icon: "💻",
    description: "Computer architecture, hardware fundamentals, and OS concepts.",
    link: "https://drive.google.com/file/d/1k8gEVs025VHsfv2ZP1pipeh7e0RvZLE5/view",
  },
  {
    title: "The Bits & Bytes of Computer Networking",
    issuer: "Google",
    date: "October 2024",
    icon: "🌐",
    description: "Network protocols, TCP/IP, DNS, and internet infrastructure.",
    link: "https://drive.google.com/file/d/1J0x7wmgnbYKxubBLYQZkpkV7zcMR9-sW/view",
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-28 md:py-36 relative">
      <div className="container-width max-w-4xl mx-auto">
        <div className="mb-16">
          <span className="text-indigo-400 font-medium text-sm tracking-widest uppercase mb-4 block">Credentials</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Certifications</h2>
          <p className="text-gray-400 max-w-2xl text-lg">Professional certifications from leading institutions.</p>
        </div>

        <div className="space-y-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all flex items-start gap-5"
            >
              <span className="text-3xl shrink-0">{cert.icon}</span>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-white font-semibold text-lg leading-tight group-hover:text-indigo-300 transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-indigo-400 text-sm font-medium mt-0.5">{cert.issuer}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs text-gray-500 bg-white/5 border border-white/5 px-3 py-1 rounded-full whitespace-nowrap">
                      {cert.date}
                    </span>
                    {cert.link && (
                      <a href={cert.link} target="_blank" rel="noopener noreferrer" aria-label="View certificate">
                        <ExternalLink size={15} className="text-gray-500 hover:text-indigo-400 transition-colors" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-gray-500 text-sm mt-2">{cert.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
