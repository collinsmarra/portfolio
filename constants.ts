import { Experience, Project, Skill, Award } from './types';

export const PERSONAL_INFO = {
  name: "Collins Kiplagat",
  title: "Software Developer",
  location: "Nairobi, Kenya",
  email: "collinskiplagat8@gmail.com",
  phone: "+254 710 655 304",
  summary: "I am a dedicated Software Developer currently working full-time at Guru Solutions and a passionate hobbyist in my free time. I focus on building robust applications and constantly work on personal projects to push my technical boundaries. Currently, I am leading the rebuild of StoreYako, leveraging Rust for a high-performance backend and TypeScript for a modern frontend. I am passionate about creating efficient, scalable software and solving complex technical challenges."
};

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-guru",
    role: "Software Developer",
    company: "Guru Solutions",
    period: "2024 - Present",
    description: "Developing a Content Management System (CMS) using C#, Blazor, ASP.NET Razor Pages, MVC, and the .NET ecosystem. Designed and implemented feature enhancements to streamline content workflows, boosting system efficiency and usability. Collaborated with cross-functional teams to align technical execution with business goals.",
    technologies: ["C#", "Blazor", "ASP.NET Core"]
  },
  {
    id: "exp-storeyako",
    role: "Software Developer",
    company: "StoreYako",
    period: "2023 - Present",
    url: "https://www.storeyako.com",
    description: "Successfully rebuilt the platform, which is currently in beta testing in my local town. Migrated the entire backend to Rust for high performance and safety, and re-engineered the frontend using TypeScript for a modern, responsive user experience.",
    technologies: ["Rust", "TypeScript", "React"]
  },
  {
    id: "exp-mpesa",
    role: "Cyber Security Intern",
    company: "M-PESA Africa",
    period: "Mar 2022 - Sept 2022",
    description: "Participated in key projects that strengthened security across multiple countries. Collaborated with teams to implement advanced tools for improved protection (EDR) and resolved deployment issues to ensure compliance and seamless integration.",
    technologies: ["Security Analysis", "EDR (Mandiant)", "Network Security"]
  }
];

export const SKILLS: Skill[] = [
  { name: "Rust", category: "Language" },
  { name: "TypeScript", category: "Language" },
  { name: "C#", category: "Language" },
  { name: "SQL (Postgres)", category: "Language" },
  
  { name: "ASP.NET Core", category: "Platform" },
  { name: "Blazor", category: "Platform" },
  { name: "ReactJs", category: "Platform" },
  { name: "Axum", category: "Platform" },

  { name: "Linux", category: "Core" },
];

export const AWARDS: Award[] = [
  {
    id: "award-1",
    title: "WhiteHat Hall of Fame",
    issuer: "Safaricom"
  },
  {
    id: "award-2",
    title: "WhiteHat Hall of Fame",
    issuer: "Telekom"
  }
];

export const EDUCATION = {
  degree: "Bachelor of Science in Computer Science",
  school: "Kabarak University",
  year: "2018 - 2022"
};