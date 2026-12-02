export const profile = {
  name: "Nguyễn Văn Quốc Lâm",
  shortName: "Quốc Lâm",
  initials: "QL",
  role: "Frontend Developer",
  focus: "ReactJS & TypeScript",
  location: "Vietnam",
  email: "qlam162004@gmail.com",
  github: "https://github.com/NguyenVanQuocLam",
  facebook: "https://www.facebook.com/teddy.lam.04/",
  availability: "Open to Fresher / Junior Frontend roles",
  headline: "Building modern web experiences with React and TypeScript.",
  intro:
    "I'm a recent Information Technology graduate who enjoys turning ideas into clean, responsive interfaces. I work mainly with React and TypeScript, and I'm looking for a Fresher / Junior Frontend role where I can keep learning and ship real products.",
  about: [
    "I am a recent Information Technology graduate with a strong interest in Frontend Development, particularly in ReactJS and TypeScript.",
    "I am passionate about building modern, user-friendly web interfaces and eager to contribute to real-world web products. I am continuously improving my skills in frontend development, web performance, and software quality.",
    "I am currently seeking a Fresher / Junior Frontend Developer opportunity where I can apply my knowledge, gain practical experience, and grow as a developer.",
  ],
  objective:
    "Fresher / Junior Frontend Developer — apply my knowledge, gain practical experience, and grow with a product team.",
  interests: ["Programming"],
  education: {
    school: "University of Transport Ho Chi Minh City (UTH)",
    shortSchool: "UTH",
    major: "Information Technology",
    period: "2022–2026",
    status: "Graduated",
  },
  certificate: {
    title: "Google Cloud Computing Foundations Certificate",
    date: "January 2026",
    type: "Certificate",
  },
} as const;

export type Profile = typeof profile;
