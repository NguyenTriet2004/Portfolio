import React, { useState, useEffect } from "react";
import { X, Save, RotateCcw, MessageSquare, Trash2, Calendar, Mail, FileText, Check } from "lucide-react";
import { PortfolioData } from "../types";

interface EditPanelProps {
  isOpen: boolean;
  onClose: () => void;
  data: PortfolioData;
  onSave: (newData: PortfolioData) => void;
  onReset: () => void;
}

export const EditPanel: React.FC<EditPanelProps> = ({
  isOpen,
  onClose,
  data,
  onSave,
  onReset,
}) => {
  const [localData, setLocalData] = useState<PortfolioData>({ ...data });
  const [messages, setMessages] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<"content" | "messages">("content");

  useEffect(() => {
    setLocalData({ ...data });
  }, [data, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const stored = JSON.parse(localStorage.getItem("portfolio_messages") || "[]");
      setMessages(stored);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleTextChange = (path: string, value: string) => {
    setLocalData((prev) => {
      const updated = { ...prev };
      if (path.startsWith("socials.")) {
        const field = path.split(".")[1] as keyof typeof prev.socials;
        updated.socials = { ...prev.socials, [field]: value };
      } else if (path.startsWith("contactInfo.")) {
        const field = path.split(".")[1] as keyof typeof prev.contactInfo;
        updated.contactInfo = { ...prev.contactInfo, [field]: value };
      } else {
        const field = path as keyof Omit<PortfolioData, "socials" | "contactInfo" | "achievements" | "projects" | "skillCategories">;
        (updated as any)[field] = value;
      }
      return updated;
    });
  };

  const handleAchievementChange = (id: string, value: string) => {
    setLocalData((prev) => {
      const updatedAch = prev.achievements.map((ach) =>
        ach.id === id ? { ...ach, value } : ach
      );
      return { ...prev, achievements: updatedAch };
    });
  };

  const handleProjectChange = (id: string, field: "title" | "slogan" | "description", value: string) => {
    setLocalData((prev) => {
      const updatedProj = prev.projects.map((p) =>
        p.id === id ? { ...p, [field]: value } : p
      );
      return { ...prev, projects: updatedProj };
    });
  };

  const handleSave = () => {
    onSave(localData);
    onClose();
  };

  const handleDeleteMessage = (idx: number) => {
    const updated = messages.filter((_, i) => i !== idx);
    setMessages(updated);
    localStorage.setItem("portfolio_messages", JSON.stringify(updated));
  };

  const handleClearAllMessages = () => {
    if (window.confirm("Bạn có chắc muốn xóa tất cả tin nhắn?")) {
      setMessages([]);
      localStorage.removeItem("portfolio_messages");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Slide drawer panel */}
      <div className="relative w-full max-w-lg sm:max-w-xl h-full bg-[#0a0d16] border-l border-slate-800 shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
        
        {/* Header Drawer */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">Tùy chỉnh thông tin Portfolio</h3>
            <p className="text-xs text-slate-500 font-medium">Chỉnh sửa trực tiếp nội dung hiển thị trên website</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800/60 rounded-lg cursor-pointer transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-2 border-b border-slate-800/80 bg-slate-950/20 text-sm">
          <button
            onClick={() => setActiveTab("content")}
            className={`py-3 font-semibold border-b-2 text-center transition-all cursor-pointer ${
              activeTab === "content" ? "border-blue-500 text-blue-400 bg-slate-950/30" : "border-transparent text-slate-400 hover:text-white"
            }`}
          >
            Nội dung hiển thị
          </button>
          <button
            onClick={() => setActiveTab("messages")}
            className={`py-3 font-semibold border-b-2 text-center transition-all cursor-pointer flex items-center justify-center gap-2 ${
              activeTab === "messages" ? "border-blue-500 text-blue-400 bg-slate-950/30" : "border-transparent text-slate-400 hover:text-white"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Tin nhắn đã nhận
            {messages.length > 0 && (
              <span className="px-1.5 py-0.5 text-[10px] bg-blue-600 text-white font-extrabold rounded-full animate-pulse">
                {messages.length}
              </span>
            )}
          </button>
        </div>

        {/* Scrollable Configuration Fields */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 text-left no-scrollbar">
          {activeTab === "content" ? (
            <>
              {/* General details */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest font-mono pb-1.5 border-b border-slate-850">
                  Thông tin chung
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 font-mono">TÊN ĐẦY ĐỦ</label>
                    <input
                      type="text"
                      value={localData.name}
                      onChange={(e) => handleTextChange("name", e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500/55 font-sans"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 font-mono">VAI TRÒ / CHỨC DANH</label>
                    <input
                      type="text"
                      value={localData.jobTitle}
                      onChange={(e) => handleTextChange("jobTitle", e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500/55 font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 font-mono">TIÊU ĐỀ PHẬN SỰ (FOCUS)</label>
                    <input
                      type="text"
                      value={localData.focusTitle}
                      onChange={(e) => handleTextChange("focusTitle", e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500/55 font-sans"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 font-mono">GIỚI THIỆU NGẮN (BIO)</label>
                    <textarea
                      rows={3}
                      value={localData.bio}
                      onChange={(e) => handleTextChange("bio", e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500/55 font-sans resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Achievements stats config */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest font-mono pb-1.5 border-b border-slate-850">
                  Chỉ số thành tựu (Thống kê)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {localData.achievements.map((item) => (
                    <div key={item.id} className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400 font-mono block truncate">
                        {item.label.toUpperCase()}
                      </label>
                      <input
                        type="text"
                        value={item.value}
                        onChange={(e) => handleAchievementChange(item.id, e.target.value)}
                        className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500/55 font-sans"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact key config fields */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest font-mono pb-1.5 border-b border-slate-850">
                  Thông tin liên hệ & Về tôi
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 font-mono">HỌ TÊN</label>
                    <input
                      type="text"
                      value={localData.contactInfo.fullName}
                      onChange={(e) => handleTextChange("contactInfo.fullName", e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500/55 font-sans"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 font-mono">EMAIL CHÍNH</label>
                    <input
                      type="text"
                      value={localData.contactInfo.email}
                      onChange={(e) => handleTextChange("contactInfo.email", e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500/55 font-sans"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 font-mono">ĐỊA CHỈ</label>
                    <input
                      type="text"
                      value={localData.contactInfo.address}
                      onChange={(e) => handleTextChange("contactInfo.address", e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500/55 font-sans"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 font-mono">SẴN SÀNG LÀM VIỆC</label>
                    <input
                      type="text"
                      value={localData.contactInfo.availability}
                      onChange={(e) => handleTextChange("contactInfo.availability", e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500/55 font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* Social URLs configure */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest font-mono pb-1.5 border-b border-slate-850">
                  Mạng xã hội (Đường dẫn)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 font-mono">GITHUB URL</label>
                    <input
                      type="text"
                      value={localData.socials.github}
                      onChange={(e) => handleTextChange("socials.github", e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-blue-500/55 font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 font-mono">LINKEDIN URL</label>
                    <input
                      type="text"
                      value={localData.socials.linkedin}
                      onChange={(e) => handleTextChange("socials.linkedin", e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-blue-500/55 font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 font-mono">FACEBOOK URL</label>
                    <input
                      type="text"
                      value={localData.socials.facebook}
                      onChange={(e) => handleTextChange("socials.facebook", e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-blue-500/55 font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 font-mono">EMAIL LIÊN HỆ</label>
                    <input
                      type="text"
                      value={localData.socials.email}
                      onChange={(e) => handleTextChange("socials.email", e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-blue-500/55 font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Projects Title descriptions */}
              <div className="space-y-6">
                <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest font-mono pb-1.5 border-b border-slate-850">
                  Tên & mô tả các dự án tiêu biểu
                </h4>
                {localData.projects.map((project, index) => (
                  <div key={project.id} className="p-4 bg-slate-950/60 border border-slate-850 rounded-xl space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold font-mono px-2 py-0.5 bg-blue-950 border border-blue-500/10 text-blue-400 rounded-full">
                        DỰ ÁN {index + 1}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 font-mono">TÊN DỰ ÁN</label>
                          <input
                            type="text"
                            value={project.title}
                            onChange={(e) => handleProjectChange(project.id, "title", e.target.value)}
                            className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-md text-xs text-slate-300 focus:outline-none focus:border-blue-500/50"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 font-mono">SLOGAN / THƯƠNG HIỆU</label>
                          <input
                            type="text"
                            value={project.slogan}
                            onChange={(e) => handleProjectChange(project.id, "slogan", e.target.value)}
                            className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-md text-xs text-slate-300 focus:outline-none focus:border-blue-500/50"
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 font-mono">MÔ TẢ CHI TIẾT</label>
                        <textarea
                          rows={2}
                          value={project.description}
                          onChange={(e) => handleProjectChange(project.id, "description", e.target.value)}
                          className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-md text-xs text-slate-300 focus:outline-none focus:border-blue-500/50 resize-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            /* Received Message List section */
            <div className="space-y-4 h-full">
              <div className="flex items-center justify-between pb-3 border-b border-slate-850">
                <span className="text-xs font-bold text-slate-400 font-mono">Danh sách ({messages.length})</span>
                {messages.length > 0 && (
                  <button
                    onClick={handleClearAllMessages}
                    className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold text-red-400 bg-red-950/20 border border-red-500/10 hover:border-red-500 hover:bg-red-950/60 rounded-lg cursor-pointer transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Xóa tất cả
                  </button>
                )}
              </div>

              {messages.length === 0 ? (
                <div className="py-20 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="p-3 bg-slate-900 border border-slate-800 text-slate-600 rounded-xl">
                    <MessageSquare className="w-8 h-8" />
                  </div>
                  <p className="text-sm font-semibold text-slate-400">Chưa nhận được tin nhắn nào</p>
                  <p className="text-xs text-slate-600 max-w-xs leading-relaxed">
                    Hãy thử kéo xuống Contact Form gửi tin nhắn và quay lại đây để xem thông tin lưu trữ!
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((msg, i) => (
                    <div
                      key={i}
                      className="p-5 bg-slate-950/80 border border-slate-800/80 hover:border-blue-500/10 rounded-xl relative group text-slate-300 text-xs font-medium space-y-3"
                    >
                      {/* Delete button discrete */}
                      <button
                        onClick={() => handleDeleteMessage(i)}
                        className="absolute top-4 right-4 p-1 text-slate-650 hover:text-red-505 bg-slate-900/40 border border-slate-800/60 hover:border-red-500/10 rounded-lg hover:bg-slate-800/20 transition-all cursor-pointer"
                        title="Xóa tin nhắn"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-blue-950 border border-blue-500/10 text-blue-400 rounded-full font-mono text-[9px] font-extrabold uppercase">
                          Inquiry #{i + 1}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(msg.timestamp).toLocaleString("vi-VN")}
                        </span>
                      </div>

                      <div className="space-y-1.5 border-t border-slate-900 pt-2.5">
                        <p className="flex items-center gap-1.5">
                          <span className="text-slate-500 font-bold uppercase font-mono">Người gửi:</span>
                          <span className="text-slate-200 font-bold font-sans">{msg.name}</span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <span className="text-slate-500 font-bold uppercase font-mono">Email:</span>
                          <span className="text-blue-400 font-mono flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5" />
                            {msg.userEmail}
                          </span>
                        </p>
                        {msg.subject && (
                          <p className="flex items-start gap-1.5">
                            <span className="text-slate-500 font-bold uppercase font-mono mt-0.5">Tiêu đề:</span>
                            <span className="text-slate-300 font-semibold font-sans">{msg.subject}</span>
                          </p>
                        )}
                      </div>

                      <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-lg text-slate-400 font-sans leading-relaxed flex gap-1.5">
                        <FileText className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                        <p>{msg.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer actions panel */}
        {activeTab === "content" && (
          <div className="p-6 border-t border-slate-800/80 bg-slate-950/40 grid grid-cols-2 gap-4">
            <button
              onClick={onReset}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 border border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-white rounded-xl text-sm font-semibold cursor-pointer transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              Reset mặc định
            </button>
            <button
              onClick={handleSave}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold cursor-pointer transition-all shadow-lg shadow-blue-500/5 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Save className="w-4 h-4" />
              Lưu thay đổi
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
