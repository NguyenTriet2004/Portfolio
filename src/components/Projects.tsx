import React from "react";
import { Check, ExternalLink, Folder } from "lucide-react";
import { Project } from "../types";

interface ProjectsProps {
  projects: Project[];
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  
  // Custom graphic renders based on theme names
  const renderBannerHeader = (theme: string, slogan: string, imageUrl?: string) => {
    if (imageUrl) {
      return (
        <div className="relative h-48 w-full flex items-center justify-center overflow-hidden">
          {/* Real Project Mockup Background */}
          <img 
            src={imageUrl} 
            alt={slogan} 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            referrerPolicy="no-referrer"
          />
          {/* Subtle responsive overlay for contrast */}
          <div className="absolute inset-0 bg-slate-950/45 group-hover:bg-slate-950/40 transition-colors duration-300 z-10" />
          
          <div className="z-20 text-center px-4 relative w-full">
            <span className="inline-block text-[10px] uppercase font-mono tracking-widest text-[#e2e8f0] font-bold bg-black/50 backdrop-blur-xs px-2.5 py-0.5 rounded-full border border-white/10 mb-2">
              {theme === "construction" ? "Xây Dựng" : theme === "paint" ? "Thương Mại Điện Tử & Sơn" : "E-Learning & Giáo Dục"}
            </span>
            <h4 className="text-sm md:text-base font-extrabold text-white tracking-wide leading-snug drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] px-2">
              {slogan}
            </h4>
          </div>
        </div>
      );
    }

    switch (theme) {
      case "construction":
        return (
          <div className="relative h-48 w-full bg-gradient-to-br from-amber-600 via-amber-700 to-yellow-800 flex items-center justify-center overflow-hidden">
            {/* Blueprint Grid Lines */}
            <div className="absolute inset-0 opacity-15" style={{
              backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
              backgroundSize: "20px 20px"
            }} />
            <div className="absolute inset-0 bg-black/10 z-10" />
            <div className="z-20 text-center px-6">
              <span className="text-xs uppercase font-mono tracking-widest text-amber-200 font-semibold bg-black/30 px-3 py-1 rounded-full">
                Xây Dựng
              </span>
              <h4 className="text-lg md:text-xl font-extrabold text-white tracking-wider mt-2.5 drop-shadow-md">
                {slogan}
              </h4>
            </div>
          </div>
        );
      case "paint":
        return (
          <div className="relative h-48 w-full bg-gradient-to-tr from-rose-500 via-purple-600 to-indigo-600 flex items-center justify-center overflow-hidden">
            {/* Paint Waves overlay */}
            <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-pink-500/20 rounded-full blur-xl animate-pulse" />
            <div className="absolute -top-10 -right-10 w-44 h-44 bg-amber-400/20 rounded-full blur-xl animate-pulse" />
            <div className="absolute inset-0 bg-black/10 z-10" />
            <div className="z-20 text-center px-6">
              <span className="text-xs uppercase font-mono tracking-widest text-pink-200 font-semibold bg-black/30 px-3 py-1 rounded-full">
                Thương Mại Điện Tử
              </span>
              <h4 className="text-lg md:text-xl font-extrabold text-white tracking-wider mt-2.5 drop-shadow-md">
                {slogan}
              </h4>
            </div>
          </div>
        );
      case "elearning":
        return (
          <div className="relative h-48 w-full bg-gradient-to-br from-blue-600 via-cyan-700 to-teal-800 flex items-center justify-center overflow-hidden">
            {/* Dynamic Star Nodes code terminal style */}
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: "linear-gradient(45deg, #00f 25%, transparent 25%), linear-gradient(-45deg, #00f 25%, transparent 25%)",
              backgroundSize: "30px 30px"
            }} />
            <div className="absolute inset-0 bg-black/10 z-10" />
            <div className="z-20 text-center px-6">
              <span className="text-xs uppercase font-mono tracking-widest text-cyan-200 font-semibold bg-black/30 px-3 py-1 rounded-full">
                E-Learning
              </span>
              <h4 className="text-lg md:text-xl font-extrabold text-white tracking-wider mt-2.5 drop-shadow-md">
                {slogan}
              </h4>
            </div>
          </div>
        );
      default:
        return (
          <div className="relative h-48 w-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-black/20 z-10" />
            <div className="z-20 text-center px-6">
              <h4 className="text-lg md:text-xl font-extrabold text-white tracking-wider">
                {slogan}
              </h4>
            </div>
          </div>
        );
    }
  };

  return (
    <section id="projects" className="py-24 border-t border-slate-200 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 text-left">
          <div>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">
              DỰ ÁN NỔI BẬT
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1.5">
              Một số dự án đã hoàn thành
            </h2>
          </div>
          <a
            href="https://github.com/NguyenTriet2004"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors shrink-0 group"
          >
            Xem tất cả dự án
            <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
        
        {/* Project Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-slate-50 border border-slate-200/80 hover:border-blue-500/30 rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-xl hover:shadow-blue-500/5 group transition-all duration-300 transform hover:-translate-y-1.5"
            >
              {/* Card visual banner block */}
              {renderBannerHeader(project.colorTheme, project.slogan, project.imageUrl)}

              {/* Card content bodies */}
              <div className="p-6 flex-1 flex flex-col justify-between text-left animate-fade-in">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-blue-600">
                      <Folder className="w-5 h-5 animate-pulse" />
                      <span className="text-xs font-mono font-bold tracking-wider uppercase">Project Card</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 hover:text-slate-950 transition-colors"
                          title="Xem mã nguồn trên GitHub"
                        >
                          <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-current" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                          </svg>
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 hover:text-blue-600 transition-colors"
                          title="Xem thực tế Website"
                        >
                          <ExternalLink className="w-4.5 h-4.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link flex items-center gap-1.5 hover:text-blue-600 transition-colors text-xl font-bold text-slate-900 tracking-tight"
                    >
                      <span>{project.title}</span>
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover/link:text-blue-600 shrink-0 transition-opacity opacity-0 group-hover:opacity-100" />
                    </a>
                  ) : (
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                  )}

                  <p className="text-slate-650 text-sm leading-relaxed font-semibold">
                    {project.description}
                  </p>

                  <div className="space-y-2 pt-1">
                    <p className="text-xs font-bold text-slate-450 uppercase tracking-wider font-mono">
                      Tính năng nổi bật
                    </p>
                    <ul className="space-y-2">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 font-semibold animate-in fade-in slide-in-from-left-1 duration-200">
                          <Check className="w-4.5 h-4.5 text-blue-500 shrink-0 mt-0.5" strokeWidth={3} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech tags footer list */}
                <div className="flex flex-wrap gap-1.5 pt-6 mt-6 border-t border-slate-200/80">
                  {project.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-semibold font-mono text-slate-600 bg-slate-100 border border-slate-200 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
