import React from "react";
import { Github, Linkedin, Facebook, Mail } from "lucide-react";

interface FooterProps {
  name: string;
  role: string;
  socials: {
    github: string;
    linkedin: string;
    facebook: string;
    email: string;
  };
}

export const Footer: React.FC<FooterProps> = ({ name, role, socials }) => {
  const currentYear = new Date().getFullYear();

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-[#070b14] border-t border-slate-900 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Brand info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a href="#" onClick={handleLogoClick} className="flex items-center gap-1 group">
              <span className="text-xl font-extrabold text-blue-500 font-mono tracking-wider">NST</span>
              <span className="text-base font-bold text-white group-hover:text-blue-450 transition-colors tracking-tight">
                {name}
              </span>
            </a>
            <span className="text-xs text-slate-400 font-medium font-sans mt-0.5">
              {role}
            </span>
          </div>

          {/* Center Copyright details */}
          <div className="text-sm font-medium text-slate-400 text-center">
            &copy; {currentYear} {name}. Tất cả quyền được bảo lưu.
          </div>

          {/* Right Social Anchors */}
          <div className="flex items-center gap-3">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-900/40 rounded-lg border border-transparent hover:border-slate-800 transition-all duration-200"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-900/40 rounded-lg border border-transparent hover:border-slate-800 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-900/40 rounded-lg border border-transparent hover:border-slate-800 transition-all duration-200"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${socials.email}`}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-900/40 rounded-lg border border-transparent hover:border-slate-800 transition-all duration-200"
              aria-label="Mail"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};
