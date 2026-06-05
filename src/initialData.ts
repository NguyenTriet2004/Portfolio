import { PortfolioData } from "./types";
import projectThanhTam from "./assets/images/project_thanh_tam_1779889077825.png";
import projectColoraPaint from "./assets/images/project_colora_paint_1779889102640.png";
import projectThayNguyen from "./assets/images/project_thay_nguyen_1779889125202.png";

export const initialPortfolioData: PortfolioData = {
  name: "Nguyễn Sĩ Triết",
  jobTitle: "Web Developer",
  focusTitle: "Chuyên React & Node.js",
  bio: "Tôi là sinh viên tốt nghiệp trường Cao đẳng Đại Việt Sài Gòn ngành CNTT, và hiện đang là sinh viên năm nhất của trường Đại học Cần Thơ. Với hơn 1 năm kinh nghiệm phát triển website qua các dự án freelance và dự án cá nhân, tôi luôn nỗ lực tạo ra những sản phẩm web chuẩn SEO, tối ưu hiệu năng và đem lại trải nghiệm tốt nhất cho người dùng.",
  socials: {
    github: "https://github.com/NguyenTriet2004",
    linkedin: "https://linkedin.com/in/nguyensitriet",
    facebook: "https://www.facebook.com/si.triet.2025",
    email: "triet1509w@gmail.com",
  },
  achievements: [
    {
      id: "exp",
      label: "Kinh nghiệm",
      value: "1 năm",
      icon: "Clock",
    },
    {
      id: "projects",
      label: "Dự án hoàn thành",
      value: "15+",
      icon: "Briefcase",
    },
    {
      id: "clients",
      label: "Khách hàng hài lòng",
      value: "10+",
      icon: "Smile",
    },
    {
      id: "ready",
      label: "Sẵn sàng làm việc",
      value: "Freelance / Full-time",
      icon: "CheckCircle",
    },
  ],
  projects: [
    {
      id: "p1",
      title: "Website Cty Xây dựng Thành Tâm",
      slogan: "XÂY DỰNG GIÁ TRỊ VỮNG BỀN",
      description:
        "Đầy đủ tính năng của một trang web chuẩn SEO như giới thiệu dịch vụ, đăng bài quảng báo, share sản phẩm, quản lý cho admin, quản lý khách hàng, nhận báo giá.",
      features: [
        "Quản lý dự án & danh mục công trình",
        "Form liên hệ & báo giá tiện lợi",
        "Tối ưu SEO & giao diện Responsive",
        "Hệ thống CMS quản trị admin toàn diện",
      ],
      techTags: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
      colorTheme: "construction",
      demoUrl: "https://cty-xay-dung-thanh-tam.vercel.app/",
      githubUrl: "https://github.com/NguyenTriet2004",
      imageUrl: projectThanhTam,
    },
    {
      id: "p2",
      title: "Website Cty Sơn Công Minh",
      slogan: "SẮC MÀU CHO CUỘC SỐNG",
      description:
        "Nền tảng thương mại điện tử chuyên nghiệp chuẩn SEO tích hợp mua bán thanh toán trực tuyến, quản lý nguồn hàng xuất nhập và quản lý thông tin khách hàng.",
      features: [
        "Giỏ hàng & thanh toán online",
        "Quản lý chi tiết sản phẩm & kho hàng",
        "Mã giảm giá cực lớn & chiến dịch marketing",
        "Thống kê doanh thu biểu đồ thực tế",
      ],
      techTags: ["React", "Node.js", "MongoDB", "Stripe"],
      colorTheme: "paint",
      demoUrl: "https://web-son.vercel.app/",
      githubUrl: "https://github.com/NguyenTriet2004",
      imageUrl: projectColoraPaint,
    },
    {
      id: "p3",
      title: "Trang web Toán học Thầy Nguyên",
      slogan: "HỌC ONLINE MỌI LÚC, MỌI NƠI",
      description:
        "Hệ thống học toán trực tuyến chuẩn SEO chất lượng cao bao gồm danh mục khóa học, lưu trữ bài giảng video, kiểm tra trắc nghiệm quiz, và thanh toán học phí online.",
      features: [
        "Xem video lessons chất lượng & tài liệu PDFs",
        "Quản lý học sinh & theo dõi tiến độ chi tiết",
        "Hệ thống đăng tin tức & bài viết ôn tập",
        "Thanh toán học phí trực tuyến tự động",
      ],
      techTags: ["React", "Node.js", "Socket.io", "MongoDB"],
      colorTheme: "elearning",
      demoUrl: "https://toanhocthaynguyen.pro.vn/",
      githubUrl: "https://github.com/NguyenTriet2004",
      imageUrl: projectThayNguyen,
    },
  ],
  skillCategories: [
    {
      title: "Frontend",
      skills: [
        { name: "HTML5", iconName: "HTML5" },
        { name: "CSS3", iconName: "CSS3" },
        { name: "JavaScript", iconName: "JavaScript" },
        { name: "React", iconName: "React" },
        { name: "Tailwind CSS", iconName: "Tailwind" },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", iconName: "Node" },
        { name: "Express.js", iconName: "Express" },
        { name: "MongoDB", iconName: "MongoDB" },
        { name: "REST API", iconName: "REST" },
        { name: "Socket.io", iconName: "Socket" },
      ],
    },
    {
      title: "Công cụ & Khác",
      skills: [
        { name: "Git", iconName: "Git" },
        { name: "GitHub", iconName: "GitHub" },
        { name: "VS Code", iconName: "VSCode" },
        { name: "AI Tools", iconName: "AI" },
      ],
    },
  ],
  contactInfo: {
    fullName: "Nguyễn Sĩ Triết",
    email: "triet1509w@gmail.com",
    address: "53/56 Nguyễn Việt Dũng, Phường Bình Thủy, TP Cần Thơ",
    availability: "Freelance / Full-time",
  },
};
