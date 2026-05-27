import React, { useState } from "react";
import { ArrowUpRight, Send, CheckCircle, Mail, Phone, MessageSquare } from "lucide-react";

interface ContactProps {
  email: string;
}

export const Contact: React.FC<ContactProps> = ({ email }) => {
  const [formData, setFormData] = useState({
    name: "",
    userEmail: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.userEmail || !formData.message) return;

    setIsSubmitting(true);
    // Simulate API request saving the message
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Save inquiries in localStorage for Sĩ Triết to inspect!
      const existingInquiries = JSON.parse(localStorage.getItem("portfolio_messages") || "[]");
      existingInquiries.push({
        ...formData,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem("portfolio_messages", JSON.stringify(existingInquiries));

      // Reset form
      setFormData({
        name: "",
        userEmail: "",
        subject: "",
        message: "",
      });
    }, 1200);
  };

  const handleScrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-slate-200 bg-slate-50 relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Segment (Always Dark Navy block like Colora's featured business deal banner) */}
        <div className="bg-gradient-to-br from-[#0a0f1d] via-[#0d1527] to-[#121c33] border border-slate-800/80 rounded-3xl p-8 sm:p-12 md:p-16 flex flex-col lg:flex-row gap-12 items-center justify-between text-left relative overflow-hidden mb-16 shadow-2xl">
          {/* Subtle bottom gradients */}
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-6 max-w-xl z-10">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest font-mono">
              SẴN SÀNG HỢP TÁC?
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Bạn có dự án cần thực hiện?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-semibold">
              Hãy cùng nhau thảo luận và biến các ý tưởng đột phá của bạn thành những sản phẩm hoàn thiện tuyệt vời.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="https://zalo.me/0559083403"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg shadow-blue-500/20 cursor-pointer text-sm"
              >
                Liên hệ trực tiếp (Zalo)
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <button
                onClick={handleScrollToProjects}
                className="group flex items-center justify-center gap-2 px-6 py-3 bg-[#131b2e] border border-slate-750 text-slate-200 font-bold rounded-xl hover:bg-slate-800/80 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer text-sm"
              >
                Xem các dự án
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </button>
            </div>
          </div>

          {/* Right Vector Mock Laptop Art component as shown in the mockup image */}
          <div className="w-full max-w-sm lg:max-w-md shrink-0 z-10">
            <div className="relative border border-slate-800 bg-[#07090f]/90 rounded-2xl shadow-xl p-4 aspect-[16/10] flex flex-col justify-between">
              {/* Laptop Screen Header Dots */}
              <div className="flex items-center gap-1.5 pb-2 border-b border-slate-850">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              </div>
              
              {/* Fake Terminal Editor lines */}
              <div className="flex-1 font-mono text-[10px] sm:text-xs text-slate-400 py-3 space-y-1 overflow-hidden">
                <p className="text-blue-400">const developer = {"{"}</p>
                <p className="pl-4">name: <span className="text-amber-300">"Nguyễn Sĩ Triết"</span>,</p>
                <p className="pl-4">role: <span className="text-amber-300">"Full Stack Web Developer"</span>,</p>
                <p className="pl-4">currentAvailability: <span className="text-emerald-400">true</span>,</p>
                <p className="pl-4">skills: [<span className="text-teal-400">"React", "NodeJS", "TailwindCSS", "MongoDB"</span>],</p>
                <p className="pl-4">readyToDeploy: <span className="text-emerald-400">true</span></p>
                <p className="text-blue-400">{"}"};</p>
                <br />
                <p className="text-slate-500">// Press below to send direct message & inquiry</p>
              </div>

              {/* Status footer inside the laptop representation */}
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 bg-slate-950/60 p-2 rounded-lg border border-slate-900 shadow-inner">
                <span>UTF-8</span>
                <span className="text-emerald-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Ready to start
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Message Form Input Panel (Light Theme Form layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          {/* Left Column Contact Quick Data */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono block mb-1">
                LIÊN HỆ VỚI TÔI
              </span>
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                Hãy để lại tin nhắn
              </h3>
              <p className="text-slate-650 text-sm mt-2 leading-relaxed font-semibold">
                Nếu bạn có thắc mắc hoặc cơ hội hợp tác kinh doanh, vui lòng điền vào biểu mẫu bên cạnh. Tôi sẽ trả lời chậm nhất trong vòng 24 giờ.
              </p>
            </div>

            <div className="space-y-4 font-sans text-sm font-medium pt-4">
              <div className="flex items-center gap-3.5 text-slate-800 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                <Mail className="w-5 h-5 text-blue-650 shrink-0" />
                <div>
                  <p className="text-xs text-slate-450 font-bold uppercase tracking-wider font-mono">Email</p>
                  <a href={`mailto:${email}`} className="hover:text-blue-600 transition-colors mt-0.5 block font-bold">{email}</a>
                </div>
              </div>
              <div className="flex items-center gap-3.5 text-slate-800 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                <Phone className="w-5 h-5 text-blue-650 shrink-0" />
                <div>
                  <p className="text-xs text-slate-450 font-bold uppercase tracking-wider font-mono">Zalo / SĐT</p>
                  <a href="https://zalo.me/0559083403" target="_blank" rel="noopener noreferrer" className="hover:text-blue-650 transition-colors mt-0.5 block font-bold text-sm">
                    0559083403 (Nhấn nhắn tin)
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Core Email-style interactive form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl relative shadow-md">
            {isSubmitted ? (
              <div className="py-12 flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-650 rounded-full animate-bounce">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">Tin nhắn đã gửi thành công!</h4>
                <p className="text-slate-600 font-semibold text-sm max-w-xs leading-relaxed">
                  Cảm ơn bạn đã liên hệ. Tôi sẽ nhanh chóng đọc thông tin và chủ động liên lạc lại với bạn sớm nhất.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-5 py-2 text-xs font-bold text-blue-600 bg-blue-50 border border-blue-200 hover:border-blue-500 hover:bg-blue-100 rounded-lg transition-all cursor-pointer"
                >
                  Gửi một tin nhắn khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">
                      Họ tên <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Nguyễn Văn A"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500/65 focus:ring-1 focus:ring-blue-500/40 transition-all font-sans"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">
                      Email của bạn <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="userEmail"
                      required
                      value={formData.userEmail}
                      onChange={handleInputChange}
                      placeholder="email@example.com"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500/65 focus:ring-1 focus:ring-blue-500/40 transition-all font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">
                    Tiêu đề cuộc họp / công việc
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Ví dụ: Cơ hội hợp tác phát triển Web"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-205 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500/65 focus:ring-1 focus:ring-blue-500/40 transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">
                    Tin nhắn chi tiết <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Hãy mô tả ngắn gọn về yêu cầu dự án hoặc câu hỏi của bạn..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-205 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500/65 focus:ring-1 focus:ring-blue-500/40 transition-all font-sans resize-none font-medium h-32"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-750 text-white font-bold rounded-xl shadow-lg shadow-blue-500/10 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all font-sans mt-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/35 border-t-white rounded-full animate-spin" />
                      Đang xử lý gửi...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Gửi tin nhắn liên hệ
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
