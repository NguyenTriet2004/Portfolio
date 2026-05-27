import React from "react";
import { User, Mail, MapPin, Briefcase } from "lucide-react";
import { ContactInfo } from "../types";

interface AboutProps {
  bio: string;
  contactInfo: ContactInfo;
  experienceValue: string;
  projectsValue: string;
}

export const About: React.FC<AboutProps> = ({
  bio,
  contactInfo,
  experienceValue,
  projectsValue,
}) => {
  return (
    <section id="about" className="py-24 border-t border-slate-200 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-12">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">
            VỀ TÔI
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1.5">
            Một chút về tôi
          </h2>
        </div>

        {/* Dual Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Story & Mini stats */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
              {bio}
            </p>

            {/* Simple stats cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl shadow-sm hover:border-blue-500/20 hover:shadow-lg transition-all hover:scale-[1.01]">
                <p className="text-3xl sm:text-4xl font-extrabold text-blue-600 tracking-tight animate-pulse">
                  {experienceValue}
                </p>
                <p className="text-xs text-slate-450 font-bold uppercase tracking-wider font-mono mt-2">
                  Năm kinh nghiệm
                </p>
              </div>
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl shadow-sm hover:border-blue-500/20 hover:shadow-lg transition-all hover:scale-[1.01]">
                <p className="text-3xl sm:text-4xl font-extrabold text-blue-600 tracking-tight animate-pulse">
                  {projectsValue}
                </p>
                <p className="text-xs text-slate-450 font-bold uppercase tracking-wider font-mono mt-2">
                  Dự án hoàn thành
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Data key-value list container */}
          <div className="lg:col-span-5">
            <div className="p-8 bg-slate-50 border border-slate-200 rounded-2xl space-y-6 text-left shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 tracking-tight pb-3 border-b border-slate-200">
                Thông tin cá nhân
              </h3>
              
              <div className="space-y-4 font-sans">
                {/* Full name item */}
                <div className="flex items-center gap-4 py-1.5">
                  <div className="p-2.5 bg-white border border-slate-200 text-blue-600 rounded-lg shadow-sm">
                    <User className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-450 font-bold font-mono tracking-wide uppercase">Họ tên</span>
                    <p className="text-sm sm:text-base font-bold text-slate-850 mt-0.5">{contactInfo.fullName}</p>
                  </div>
                </div>

                {/* Email item */}
                <div className="flex items-center gap-4 py-1.5">
                  <div className="p-2.5 bg-white border border-slate-200 text-blue-600 rounded-lg shadow-sm">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-450 font-bold font-mono tracking-wide uppercase">Email</span>
                    <p className="text-sm sm:text-base font-bold text-slate-850 mt-0.5">{contactInfo.email}</p>
                  </div>
                </div>

                {/* Place item */}
                <div className="flex items-center gap-4 py-1.5">
                  <div className="p-2.5 bg-white border border-slate-200 text-blue-600 rounded-lg shadow-sm">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-450 font-bold font-mono tracking-wide uppercase">Địa chỉ</span>
                    <p className="text-sm sm:text-base font-bold text-slate-850 mt-0.5">{contactInfo.address}</p>
                  </div>
                </div>

                {/* Work ready status item */}
                <div className="flex items-center gap-4 py-1.5">
                  <div className="p-2.5 bg-white border border-slate-200 text-blue-600 rounded-lg shadow-sm">
                    <Briefcase className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-450 font-bold font-mono tracking-wide uppercase">Sẵn sàng</span>
                    <p className="text-sm sm:text-base font-bold text-slate-855 mt-0.5">{contactInfo.availability}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
