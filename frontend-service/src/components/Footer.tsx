import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/5">
      <div className="container-width">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xl font-bold text-white">AG<span className="text-indigo-400">.</span></span>
            <p className="text-sm text-gray-600 mt-1">Software Engineer · Backend Developer · Cloud & DevOps Enthusiast</p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/aviralgoel26"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-500 hover:text-white"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com/in/aviralgoel26/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-500 hover:text-blue-400"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:aviralgoel9th@gmail.com"
              className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-500 hover:text-indigo-400"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>

          <p className="text-sm text-gray-600">
            © {currentYear} Aviral Goel. Built with React & Spring Boot.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
