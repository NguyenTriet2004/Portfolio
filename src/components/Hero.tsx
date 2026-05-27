import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Facebook,
  Mail,
  Clock,
  Briefcase,
  Users,
  CheckCircle,
} from "lucide-react";
import { Achievement } from "../types";

// Dynamic import or relative resolve of the generated portrait
import devPortrait from "../assets/images/triet.jpg";

interface HeroProps {
  name: string;
  jobTitle: string;
  focusTitle: string;
  bio: string;
  socials: {
    github: string;
    linkedin: string;
    facebook: string;
    email: string;
  };
  achievements: Achievement[];
}

export const Hero: React.FC<HeroProps> = ({
  name,
  jobTitle,
  focusTitle,
  bio,
  socials,
  achievements,
}) => {
  const [typedFocus, setTypedFocus] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const phrases = [jobTitle, focusTitle, "Chuyên Nghiệp & Tận Tâm"];

  // Responsive typing animation matching the terminal layout instructions
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentPhrase = phrases[phraseIdx];

    if (!isDeleting) {
      if (charIdx < currentPhrase.length) {
        timer = setTimeout(() => {
          setTypedFocus(currentPhrase.substring(0, charIdx + 1));
          setCharIdx(charIdx + 1);
        }, 120);
      } else {
        // Wait before deleting
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
      }
    } else {
      if (charIdx > 0) {
        timer = setTimeout(() => {
          setTypedFocus(currentPhrase.substring(0, charIdx - 1));
          setCharIdx(charIdx - 1);
        }, 60);
      } else {
        setIsDeleting(false);
        setPhraseIdx((phraseIdx + 1) % phrases.length);
      }
    }

    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, phraseIdx]);

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const renderIcon = (iconName: string) => {
    const iconClass = "w-5 h-5 text-blue-500";
    switch (iconName) {
      case "Clock":
        return <Clock className={iconClass} />;
      case "Briefcase":
        return <Briefcase className={iconClass} />;
      case "Smile":
      case "Users":
        return <Users className={iconClass} />;
      case "CheckCircle":
        return <CheckCircle className={iconClass} />;
      default:
        return <Briefcase className={iconClass} />;
    }
  };

  return (
    <section
      id="home"
      className="pt-32 pb-24 md:py-36 min-h-screen flex items-center justify-center relative overflow-hidden bg-[#070b14]"
    >
      {/* Background Decorative Mesh Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Greeting & Call To Actions */}
          <div className="lg:col-span-6 space-y-6 text-left order-2 lg:order-1">
            <div className="space-y-2">
              <span className="text-sm sm:text-base font-bold text-blue-400 tracking-wider uppercase font-mono">
                Xin chào, tôi là
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-none">
                {name}
                <span className="text-blue-500">.</span>
              </h1>
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-400 font-sans tracking-tight">
                {jobTitle}
              </h2>
              <div className="flex items-center gap-1.5 h-8">
                <span className="text-lg sm:text-xl text-slate-300 font-bold font-sans">
                  {focusTitle}
                </span>
                <span className="text-blue-400 font-bold animate-ping text-lg font-mono">
                  |
                </span>
              </div>
            </div>

            <p className="text-slate-200 text-sm sm:text-base md:text-lg max-w-lg leading-relaxed font-medium">
              {bio}
            </p>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => handleScrollTo("#projects")}
                className="group flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg shadow-blue-500/20 cursor-pointer text-sm"
              >
                Xem dự án của tôi
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </button>
              <button
                onClick={() => handleScrollTo("#contact")}
                className="group flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 border border-slate-700 text-slate-200 font-bold rounded-lg hover:bg-slate-800 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer text-sm"
              >
                Liên hệ với tôi
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </button>
            </div>

            {/* Social Group */}
            <div className="pt-6 space-y-3">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">
                Kết nối với tôi
              </p>
              <div className="flex items-center gap-4">
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-slate-900 border border-slate-800 hover:border-blue-500/30 text-slate-400 hover:text-white rounded-lg transition-all duration-200"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-slate-900 border border-slate-800 hover:border-blue-500/30 text-slate-400 hover:text-white rounded-lg transition-all duration-200"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-slate-900 border border-slate-800 hover:border-blue-500/30 text-slate-400 hover:text-white rounded-lg transition-all duration-200"
                  aria-label="Facebook Profile"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${socials.email}`}
                  className="p-2.5 bg-slate-900 border border-slate-800 hover:border-blue-500/30 text-slate-400 hover:text-white rounded-lg transition-all duration-200"
                  aria-label="Send Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Middle Column: Professional Portrait Frame */}
          <div className="lg:col-span-3 flex justify-center order-1 lg:order-2">
            <div className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[420px] rounded-2xl overflow-hidden shadow-2xl bg-zinc-950 border border-slate-800 group">
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60 z-10 pointer-events-none" />
              {/* Highlight Overlay */}
              <div className="absolute inset-0 bg-blue-500/5 mix-blend-color z-10" />
              <img
                src={devPortrait}
                alt={name}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-all duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Column: Statistics Grid */}
          <div className="lg:col-span-3 space-y-4 order-3 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {achievements.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-slate-900/60 border border-slate-8 w-full hover:border-blue-500/30 rounded-xl flex items-center gap-4 hover:shadow-lg hover:shadow-blue-500/2 transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="p-3 bg-blue-950/40 border border-blue-500/15 rounded-lg shrink-0">
                    {renderIcon(item.icon)}
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">
                      {item.label}
                    </p>
                    <p className="text-sm sm:text-base font-extrabold text-white tracking-tight mt-0.5">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
