import React from "react";
import { SkillCategory } from "../types";
import { TechIcon } from "./TechIcons";

interface SkillsProps {
  categories: SkillCategory[];
}

export const Skills: React.FC<SkillsProps> = ({ categories }) => {
  return (
    <section id="skills" className="py-24 border-t border-slate-200 bg-slate-50 relative">
      <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full font-sans">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14 text-left">
          <div className="max-w-xl">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono animate-pulse">
              KỸ NĂNG
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1.5">
              Công nghệ & công cụ tôi sử dụng
            </h2>
          </div>
          <p className="text-slate-650 text-sm sm:text-base leading-relaxed max-w-sm font-semibold">
            Tôi không ngừng học hỏi và cập nhật các công nghệ mới để mang đến giải pháp tốt nhất.
          </p>
        </div>

        {/* Categories Flex Grid */}
        <div className="space-y-10">
          {categories.map((category) => (
            <div
              key={category.title}
              className="p-8 bg-white border border-slate-200 rounded-2xl text-left shadow-sm"
            >
              <h3 className="text-xs font-extrabold text-slate-500 tracking-wider uppercase font-mono mb-6 pb-2 border-b border-slate-200 inline-block">
                {category.title}
              </h3>

              {/* Skill grid items wrapper */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-4 bg-slate-50 border border-slate-200/80 hover:border-blue-500/35 rounded-xl flex flex-col items-center justify-center text-center gap-3 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5 group hover:-translate-y-1 shadow-sm"
                  >
                    <div className="p-2 bg-white border border-slate-200 rounded-lg group-hover:scale-110 transition-transform duration-300 shadow-sm">
                      <TechIcon name={skill.iconName} className="w-10 h-10" />
                    </div>
                    <span className="text-xs font-bold text-slate-700 tracking-tight block font-sans">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
