import React from "react";
import { Edit3, Menu, X } from "lucide-react";

interface HeaderProps {
  name: string;
  role: string;
  openEditPanel: () => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({
  name,
  role,
  openEditPanel,
  activeSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { label: "Trang chủ", href: "#home" },
    { label: "Dự án", href: "#projects" },
    { label: "Kỹ năng", href: "#skills" },
    { label: "Về tôi", href: "#about" },
    { label: "Liên hệ", href: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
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

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-[#070b14]/90 backdrop-blur-md border-b border-slate-800/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-1.5">
            <span className="text-xl font-extrabold text-blue-500 font-mono tracking-wider">NST</span>
            <span className="text-lg font-bold text-white tracking-tight">{name}</span>
          </div>
          <span className="text-xs text-slate-400 font-medium font-sans mt-[-2px]">{role}</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`relative px-1 py-2 text-sm font-semibold transition-all duration-200 hover:text-blue-400 ${
                  isActive ? "text-blue-400" : "text-slate-350"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500 rounded-full animate-pulse" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={openEditPanel}
            title="Tùy chỉnh nội dung"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-blue-400 bg-blue-950/40 border border-blue-500/30 hover:border-blue-500/80 hover:bg-blue-950/80 rounded-full transition-all duration-200 cursor-pointer font-medium font-sans animate-pulse hover:animate-none"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Chỉnh sửa</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 md:hidden text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-full transition-all duration-200 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#080d16] border-b border-slate-800 py-6 px-6 shadow-2xl space-y-4">
          <div className="flex flex-col gap-4 text-left">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`text-[#0fa5fa] hover:text-white text-base font-semibold py-2 border-b border-slate-900 ${
                  activeSection === item.href.slice(1) ? "text-blue-400" : "text-slate-300"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
