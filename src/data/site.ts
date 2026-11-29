export type NavItem = {
  label: string;
  href: string;
};

export type EducationIcon = "graduation" | "book" | "school" | "notebook" | "quran";

export type EducationItem = {
  title: string;
  institution: string;
  level: string;
  icon: EducationIcon;
};

export type ExperienceIcon = "presentation" | "monitor" | "teacher";

export type ExperienceItem = {
  role: string;
  institution: string;
  period: string;
  description: string;
  icon: ExperienceIcon;
  current?: boolean;
};

export type SkillIcon =
  | "code"
  | "braces"
  | "coffee"
  | "fileCode"
  | "hash"
  | "terminal"
  | "database";

export type SkillItem = {
  name: string;
  short: string;
  icon: SkillIcon;
  group: "Programming language" | "Database";
  note: string;
};

export type ServiceIcon = "education" | "development" | "lab";

export type ServiceItem = {
  title: string;
  description: string;
  icon: ServiceIcon;
  focus: string;
};

export const siteConfig = {
  name: "Arisha Qamar",
  firstName: "Arisha",
  role: "Software Engineer | Computer Science Instructor",
  tagline: "Software Engineer & Computer Science Instructor",
  description:
    "Passionate about technology, programming, and empowering the next generation through quality education.",
  intro:
    "A portfolio of code, classroom, and curiosity — built around a belief that technology is most meaningful when it is shared.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://arishaqamar.com",
  nav: [
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
  floatingLabels: [
    { label: "Software Engineer", className: "left-[-6%] top-[12%] sm:left-[-9%]" },
    { label: "Educator", className: "right-[-5%] top-[43%] sm:right-[-8%]" },
    { label: "Programmer", className: "bottom-[13%] left-[-4%] sm:left-[-7%]" },
  ],
  contact: {
    email: {
      label: "Email",
      value: "your.email@example.com",
      href: "mailto:your.email@example.com",
      placeholder: true,
    },
    phone: {
      label: "Phone",
      value: "+92 3XX XXXXXXX",
      href: "tel:+923000000000",
      placeholder: true,
    },
    linkedin: {
      label: "LinkedIn",
      value: "linkedin.com/in/your-profile",
      href: "",
      placeholder: true,
    },
  },
} as const;

export const education: EducationItem[] = [
  {
    title: "Bachelor's in Software Engineering",
    institution: "Indus University, Karachi",
    level: "Degree",
    icon: "graduation",
  },
  {
    title: "Associate Degree in Education (ADE)",
    institution: "University of Karachi",
    level: "Education",
    icon: "book",
  },
  {
    title: "Intermediate",
    institution: "Government Degree Girls College",
    level: "Intermediate",
    icon: "school",
  },
  {
    title: "Matriculation",
    institution: "Iqra School",
    level: "Matriculation",
    icon: "notebook",
  },
  {
    title: "Hifz-ul-Quran",
    institution: "Iqra School",
    level: "Quranic studies",
    icon: "quran",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Instructor",
    institution: "Jinnah Polytechnic Institute",
    period: "Present",
    description:
      "Computer science instruction at Jinnah Polytechnic Institute.",
    icon: "presentation",
    current: true,
  },
  {
    role: "IT Lab Instructor",
    institution: "Iqra School",
    period: "2025 | 1 Year",
    description: "IT lab instruction at Iqra School.",
    icon: "monitor",
  },
  {
    role: "Teacher",
    institution: "Dar-e-Arqam School",
    period: "2024 | 1 Year",
    description: "Classroom teaching at Dar-e-Arqam School.",
    icon: "teacher",
  },
];

export const skills: SkillItem[] = [
  {
    name: "C",
    short: "C",
    icon: "code",
    group: "Programming language",
    note: "Structured programming foundations",
  },
  {
    name: "C++",
    short: "C++",
    icon: "braces",
    group: "Programming language",
    note: "Object-oriented programming",
  },
  {
    name: "Java",
    short: "Java",
    icon: "coffee",
    group: "Programming language",
    note: "Object-oriented development",
  },
  {
    name: "JavaScript",
    short: "JS",
    icon: "fileCode",
    group: "Programming language",
    note: "Interactive web experiences",
  },
  {
    name: "C#",
    short: "C#",
    icon: "hash",
    group: "Programming language",
    note: "Modern application development",
  },
  {
    name: "Python",
    short: "Py",
    icon: "terminal",
    group: "Programming language",
    note: "Clear, versatile scripting",
  },
  {
    name: "MySQL",
    short: "SQL",
    icon: "database",
    group: "Database",
    note: "Relational data & queries",
  },
];

export const services: ServiceItem[] = [
  {
    title: "Computer Science Education",
    description:
      "Clear, structured instruction in computer science fundamentals, programming concepts, and problem solving.",
    icon: "education",
    focus: "Fundamentals · Programming · Problem solving",
  },
  {
    title: "Programming & Software Development",
    description:
      "Building software with a focus on clean logic, thoughtful design, and practical solutions.",
    icon: "development",
    focus: "Logic · Design · Development",
  },
  {
    title: "IT Lab Instruction",
    description:
      "Guiding students through hands-on technology practice in the computer lab.",
    icon: "lab",
    focus: "Practice · Guidance · Support",
  },
];
