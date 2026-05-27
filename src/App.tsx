/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { EditPanel } from "./components/EditPanel";
import { initialPortfolioData } from "./initialData";
import { PortfolioData } from "./types";
import { Check } from "lucide-react";

export default function App() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(() => {
    const saved = localStorage.getItem("portfolio_content_data");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as PortfolioData;
        if (parsed.skillCategories) {
          parsed.skillCategories = parsed.skillCategories.map(cat => ({
            ...cat,
            skills: cat.skills.filter(s => !["Postman", "Figma", "Docker"].includes(s.name))
          }));
        }
        // Always map the newly added image paths to stored projects to avoid empty cards
        if (parsed.projects) {
          parsed.projects = parsed.projects.map(p => {
            const originalProject = initialPortfolioData.projects.find(op => op.id === p.id);
            if (originalProject) {
              return { ...p, imageUrl: originalProject.imageUrl };
            }
            return p;
          });
        }
        // Upgrade bio, jobTitle, and contactInfo to match user's current background
        if (parsed.bio && (parsed.bio.includes("3 năm") || parsed.bio.includes("ba năm kinh nghiệm") || parsed.bio.includes("Full Stack Developer đam mê xây dựng những ứng dụng"))) {
          parsed.bio = "Tôi là sinh viên tốt nghiệp trường Cao đẳng Đại Việt Sài Gòn ngành CNTT, và hiện đang là sinh viên năm nhất của trường Đại học Cần Thơ. Với hơn 1 năm kinh nghiệm phát triển website qua các dự án freelance và dự án cá nhân, tôi luôn nỗ lực tạo ra những sản phẩm web chuẩn SEO, tối ưu hiệu năng và đem lại trải nghiệm tốt nhất cho người dùng.";
          parsed.jobTitle = "Web Developer";
          if (parsed.achievements) {
            parsed.achievements = parsed.achievements.map(ach => {
              if (ach.id === "exp") {
                return { ...ach, value: "1 năm" };
              }
              return ach;
            });
          }
          if (parsed.contactInfo) {
            parsed.contactInfo.address = "53/56 Nguyễn Việt Dũng, Phường Bình Thủy, TP Cần Thơ";
          }
          localStorage.setItem("portfolio_content_data", JSON.stringify(parsed));
        }
        if (parsed.contactInfo && (parsed.contactInfo.address === "Cần Thơ, Việt Nam" || parsed.contactInfo.address === "Đà Nẵng, Việt Nam" || !parsed.contactInfo.address)) {
          parsed.contactInfo.address = "53/56 Nguyễn Việt Dũng, Phường Bình Thủy, TP Cần Thơ";
          localStorage.setItem("portfolio_content_data", JSON.stringify(parsed));
        }
        return parsed;
      } catch (e) {
        console.error("Lỗi parse dữ liệu cũ", e);
      }
    }
    return initialPortfolioData;
  });

  const [isEditPanelOpen, setIsEditPanelOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showSaveToast, setShowSaveToast] = useState(false);

  // Monitor Scroll for Navbar Highlighting layout
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "projects", "skills", "about", "contact"];
      const scrollPosition = window.scrollY + 250; // Offset trigger for best response

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSaveData = (newData: PortfolioData) => {
    setPortfolioData(newData);
    localStorage.setItem("portfolio_content_data", JSON.stringify(newData));
    
    // Popup clean notification toast
    setShowSaveToast(true);
    setTimeout(() => {
      setShowSaveToast(false);
    }, 3000);
  };

  const handleResetData = () => {
    if (window.confirm("Bạn có chắc chắn muốn khôi phục dữ liệu ban đầu?")) {
      setPortfolioData(initialPortfolioData);
      localStorage.removeItem("portfolio_content_data");
      setIsEditPanelOpen(false);
      
      setShowSaveToast(true);
      setTimeout(() => {
        setShowSaveToast(false);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafbff] text-slate-800">
      
      {/* Dynamic Save Confirmation Toast Notification */}
      {showSaveToast && (
        <div className="fixed bottom-6 right-6 z-50 p-4 bg-white border border-slate-200 text-emerald-600 rounded-xl shadow-lg flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom duration-300">
          <div className="p-1 bg-emerald-50 text-emerald-600 rounded-full">
            <Check className="w-4 h-4" strokeWidth={3} />
          </div>
          <span className="text-xs font-bold font-sans">Đã cập nhật nội dung thành công!</span>
        </div>
      )}

      {/* Main Structural Layout Modules */}
      <Header
        name={portfolioData.name}
        role={portfolioData.jobTitle}
        openEditPanel={() => setIsEditPanelOpen(true)}
        activeSection={activeSection}
      />

      <main className="relative">
        <Hero
          name={portfolioData.name}
          jobTitle={portfolioData.jobTitle}
          focusTitle={portfolioData.focusTitle}
          bio={portfolioData.bio}
          socials={portfolioData.socials}
          achievements={portfolioData.achievements}
        />

        <Projects projects={portfolioData.projects} />

        <Skills categories={portfolioData.skillCategories} />

        <About
          bio={portfolioData.bio}
          contactInfo={portfolioData.contactInfo}
          experienceValue={portfolioData.achievements.find(a => a.id === "exp")?.value || "3+ năm"}
          projectsValue={portfolioData.achievements.find(a => a.id === "projects")?.value || "15+"}
        />

        <Contact email={portfolioData.contactInfo.email} />
      </main>

      <Footer
        name={portfolioData.name}
        role={portfolioData.jobTitle}
        socials={portfolioData.socials}
      />

      {/* Customizer sidebar Drawer menu */}
      <EditPanel
        isOpen={isEditPanelOpen}
        onClose={() => setIsEditPanelOpen(false)}
        data={portfolioData}
        onSave={handleSaveData}
        onReset={handleResetData}
      />

    </div>
  );
}
