import type { LocalizedText } from "../i18n/language";

export const profile = {
  name: "Nguyễn Văn Quốc Lâm",
  shortName: "Quốc Lâm",
  initials: "QL",
  role: {
    en: "Frontend Developer",
    vi: "Lập trình viên Frontend",
  } satisfies LocalizedText,
  focus: {
    en: "ReactJS & TypeScript",
    vi: "ReactJS & TypeScript",
  } satisfies LocalizedText,
  location: {
    en: "Vietnam",
    vi: "Việt Nam",
  } satisfies LocalizedText,
  email: "qlam162004@gmail.com",
  github: "https://github.com/NguyenVanQuocLam",
  facebook: "https://www.facebook.com/teddy.lam.04/",
  availability: {
    en: "Open to Fresher / Junior Frontend roles",
    vi: "Sẵn sàng cho các vị trí Fresher / Junior Frontend",
  } satisfies LocalizedText,
  headline: {
    en: "Building modern web experiences with React and TypeScript.",
    vi: "Xây dựng trải nghiệm web hiện đại với React và TypeScript.",
  } satisfies LocalizedText,
  intro: {
    en: "I'm a recent Information Technology graduate who enjoys turning ideas into clean, responsive interfaces. I work mainly with React and TypeScript, and I'm looking for a Fresher / Junior Frontend role where I can keep learning and ship real products.",
    vi: "Tôi là cử nhân Công nghệ Thông tin mới tốt nghiệp, thích biến ý tưởng thành giao diện sạch sẽ, đáp ứng trên nhiều thiết bị. Tôi làm việc chủ yếu với React và TypeScript và đang tìm cơ hội Fresher / Junior Frontend để tiếp tục học hỏi và tạo ra sản phẩm thực tế.",
  } satisfies LocalizedText,
  about: [
    {
      en: "I am a recent Information Technology graduate with a strong interest in Frontend Development, particularly in ReactJS and TypeScript.",
      vi: "Tôi là cử nhân ngành Công nghệ Thông tin mới tốt nghiệp, có hứng thú mạnh với Phát triển Frontend, đặc biệt là ReactJS và TypeScript.",
    },
    {
      en: "I am passionate about building modern, user-friendly web interfaces and eager to contribute to real-world web products. I am continuously improving my skills in frontend development, web performance, and software quality.",
      vi: "Tôi đam mê xây dựng các giao diện web hiện đại, thân thiện với người dùng và sẵn sàng đóng góp vào các sản phẩm web thực tế. Tôi không ngừng cải thiện kỹ năng phát triển frontend, hiệu năng web và chất lượng phần mềm.",
    },
    {
      en: "I am currently seeking a Fresher / Junior Frontend Developer opportunity where I can apply my knowledge, gain practical experience, and grow as a developer.",
      vi: "Hiện tôi đang tìm kiếm cơ hội Fresher / Junior Frontend Developer để áp dụng kiến thức, tích lũy kinh nghiệm thực tế và phát triển bản thân với tư cách là lập trình viên.",
    },
  ] satisfies LocalizedText[],
  objective: {
    en: "Fresher / Junior Frontend Developer — apply my knowledge, gain practical experience, and grow with a product team.",
    vi: "Fresher / Junior Frontend Developer — áp dụng kiến thức, tích lũy kinh nghiệm thực tế và cùng phát triển với đội ngũ sản phẩm.",
  } satisfies LocalizedText,
  interests: [
    {
      en: "Programming",
      vi: "Lập trình",
    },
  ] satisfies LocalizedText[],
  education: {
    school: {
      en: "University of Transport Ho Chi Minh City (UTH)",
      vi: "Trường Đại học Giao thông Vận tải Thành phố Hồ Chí Minh (UTH)",
    } satisfies LocalizedText,
    shortSchool: "UTH",
    major: {
      en: "Information Technology",
      vi: "Công nghệ Thông tin",
    } satisfies LocalizedText,
    period: "2022–2026",
    status: {
      en: "Graduated",
      vi: "Đã tốt nghiệp",
    } satisfies LocalizedText,
  },
  certificate: {
    title: {
      en: "Google Cloud Computing Foundations Certificate",
      vi: "Chứng chỉ Nền tảng Điện toán đám mây Google Cloud",
    } satisfies LocalizedText,
    date: {
      en: "January 2026",
      vi: "Tháng 1 năm 2026",
    } satisfies LocalizedText,
    type: {
      en: "Certificate",
      vi: "Chứng chỉ",
    } satisfies LocalizedText,
  },
} as const;

export type Profile = typeof profile;
