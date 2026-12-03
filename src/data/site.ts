import type { StaticImageData } from "next/image";
import namasteKashiShot from "@/assets/projects/namastekashi.webp";
import workforceShot from "@/assets/projects/workforce.webp";
import vatsalyaShot from "@/assets/projects/vatsalya.webp";
import namasteKashiLogo from "@/assets/logos/namastekashi.webp";
import workforceLogo from "@/assets/logos/workforce.webp";
import vatsalyaLogo from "@/assets/logos/vatsalya.webp";

/** All site content lives here. Text is taken from Bhuvi Singh's CV. */

export const site = {
  name: "Bhuvi Singh",
  roleLines: ["SOFTWARE QA", "ENGINEER"] as const,
  heroLines: ["Quality", "assurance engineer."] as const,
  headline: "Software QA Engineer | Automation Testing",
  description:
    "QA Engineer with 6+ years of experience in manual and automation testing of production-level web and mobile applications.",
  email: "bhuvisdeqa@gmail.com",
  phone: "+91-9319636419",
  address: "Noida, India",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  availability: "Immediate Joiner",
  resumeFile: "Bhuvi_Singh_Resume.pdf",
  bookingUrl: "mailto:bhuvisdeqa@gmail.com?subject=15%20min%20call",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "FAQ", href: "#faq" },
];

/** `logo` = image shown in a white tile; `monogram` is used when there is no logo file. */
export type Client = { name: string; person: string; logo?: StaticImageData; monogram?: string };

export const clientLogos: Client[] = [
  { name: "Namaste Kashi", person: "Tour & Travel", logo: namasteKashiLogo },
  { name: "Workforce", person: "HR & Compliance", logo: workforceLogo },
  { name: "COB Infra", person: "Infrastructure", monogram: "CI" },
  { name: "PK Diagnostics", person: "Diagnostics Centre", monogram: "PK" },
  { name: "Vatsalya", person: "NGO", logo: vatsalyaLogo },
];

/** Headline pieces: `accent` = gradient, `strong` = dark, `muted` = gray. */
export type HeadlinePart = { text: string; tone: "accent" | "strong" | "muted" };

export const aboutHeadline: HeadlinePart[] = [
  { text: "QA Engineer", tone: "accent" },
  { text: " with 6+ years of experience in manual and automation testing", tone: "strong" },
  { text: " of production-level web and mobile applications.", tone: "muted" },
];

export const aboutIntro =
  "Skilled in Cypress, Selenium, Playwright, Appium and API testing, with experience building automation frameworks and CI/CD-integrated test suites. Currently testing AI/ML and LLM-based platforms as a freelancer, validating model outputs, prompt workflows and multi-agent systems.";

export const stats = {
  experience: {
    value: "6+",
    label: "Years of manual and automation testing of production-level web and mobile applications.",
  },
  award: { title: "~40% less manual testing effort", detail: "Automated regression suites · WsCube Tech" },
  availability: { value: "Immediate", label: "Joiner, ready to start right away" },
  highlight:
    "Website testing for travel, HR, infrastructure, healthcare and non-profit clients: forms, navigation, cross-browser and responsive behaviour.",
};

export const experience = [
  {
    role: "Freelancer (Self-Employed)",
    company: "QA & AI Testing — Client Projects",
    period: "Jan 2026 – Present",
    points: [
      "Testing AI/ML, LLM-based and web platforms for clients, including a UK government-backed project (StreetLink).",
      "Validating model outputs, prompt automation, multi-agent workflows and backend APIs for accuracy and reliability.",
    ],
  },
  {
    role: "QA Tester (Automation + Manual)",
    company: "WsCube Tech — Client Projects (Production Level)",
    period: "Jan 2023 – Dec 2025",
    points: [
      "Designed and automated regression test suites for production-grade web applications, reducing manual testing effort by ~40%.",
      "Built reusable automation frameworks using Cypress and Selenium, improving execution efficiency and maintainability.",
      "Performed end-to-end testing across web and mobile applications, ensuring cross-platform consistency.",
      "Integrated automated test execution with CI/CD pipelines (GitHub Actions), enabling faster and reliable releases.",
      "Conducted API automation and validation to ensure data consistency across services.",
      "Used Claude AI and AI tools to generate test cases, identify edge cases, and debug failing tests.",
    ],
  },
  {
    role: "QA Tester",
    company: "DigiCoders Technologies Pvt. Ltd.",
    period: "Aug 2019 – Dec 2022",
    points: [
      "Executed functional and regression testing for e-commerce and SaaS-based applications.",
      "Created and maintained 100+ structured test cases, improving defect detection before release.",
      "Performed API testing using Postman and validated backend data flow.",
      "Collaborated with developers to debug issues and reduce production defects by ~25%.",
      "Contributed to early-stage automation scripts and reusable testing components.",
    ],
  },
];

export const skills = [
  { group: "Automation", items: ["Cypress", "Selenium WebDriver", "Playwright"] },
  { group: "Mobile Testing", items: ["Appium (Android Testing)"] },
  { group: "API Testing", items: ["Postman", "REST API Automation", "FastAPI Service Testing"] },
  { group: "AI Testing", items: ["ML Model Output Validation", "LLM Output Testing", "Prompt & Agentic Workflow Testing"] },
  { group: "Languages", items: ["JavaScript", "Python"] },
  { group: "Frameworks", items: ["Mocha", "Jest"] },
  { group: "Database", items: ["MySQL", "MongoDB"] },
  { group: "Tools", items: ["Git", "GitHub", "JIRA", "VS Code"] },
  { group: "Concepts", items: ["Page Object Model", "Test Strategy Design"] },
  { group: "AI Tools", items: ["Claude AI", "ChatGPT", "AI-based Test Case Generation"] },
];

export const education = {
  degree: "Bachelor of Technology — Computer Science and Engineering (Distance)",
  school: "Sagar Institute of Technology and Management · Jun 2025",
};

export type Project = {
  title: string;
  titleAccent?: string;
  /** Small label above the title (role, context, dates). */
  client: string;
  description: string;
  points?: string[];
  tags: string[];
  theme: "blue" | "lavender" | "sunset" | "rose" | "ember";
  href?: string;
  image?: StaticImageData;
  /** Show the image as a centred logo on white instead of a full-bleed screenshot. */
  imageIsLogo?: boolean;
};

export const projects: Project[] = [
  {
    title: "Namaste",
    titleAccent: "Kashi",
    client: "Tour & Travel Website · Testing Role",
    description: "Tested a Varanasi-based travel agency website offering spiritual and sightseeing tour packages.",
    points: [
      "Validated package listing and detail pages, and enquiry, contact and newsletter forms.",
      "Verified WhatsApp, phone and social media links, blog, gallery and embedded video content.",
      "Performed cross-browser and responsive testing on desktop and mobile.",
    ],
    tags: ["Form Validation", "Link Verification", "Cross-browser", "Responsive"],
    theme: "sunset",
    href: "https://namastekashi.com",
    image: namasteKashiShot,
  },
  {
    title: "Workforce",
    titleAccent: "Consulting",
    client: "HR & Compliance Website · Testing Role",
    description:
      "Tested the website of an HR and labour-law consultancy offering PF/ESI compliance, payroll outsourcing and HR services.",
    points: [
      "Validated the call-back request, contact and subscription forms, including field validation.",
      "Verified navigation across service, blog, case study, FAQ, careers and login pages, and the brochure download.",
    ],
    tags: ["Field Validation", "Navigation Testing", "Downloads"],
    theme: "blue",
    href: "https://workforce.org.in",
    image: workforceShot,
  },
  {
    title: "COB Infra",
    titleAccent: "Pvt Ltd",
    client: "Company Website · Testing Role",
    description: "Tested the company website of an infrastructure firm.",
    points: [
      "Performed functional, UI and navigation testing across pages and forms.",
      "Checked layout consistency across browsers and screen sizes.",
    ],
    tags: ["Functional testing", "UI testing", "Navigation", "Cross-browser layout"],
    theme: "ember",
    href: "https://cob.staynex.online",
  },
  {
    title: "PK",
    titleAccent: "Diagnostics",
    client: "Diagnostics Centre Website · Testing Role",
    description: "Tested the website of a diagnostics centre.",
    points: [
      "Performed functional, UI and form validation testing.",
      "Verified responsive behaviour on desktop and mobile devices.",
    ],
    tags: ["Functional testing", "UI testing", "Form validation", "Responsive behaviour"],
    theme: "rose",
    href: "https://pkdiagnostics.com",
  },
  {
    title: "Vatsalya",
    titleAccent: "NGO",
    client: "NGO Website · Testing Role",
    description:
      "Tested the website of a not-for-profit working on adolescent health, nutrition and gender equality in Uttar Pradesh and Madhya Pradesh.",
    points: [
      "Validated content sections, navigation and links across mission, work areas, partners and news pages.",
      "Performed cross-browser and responsive testing.",
    ],
    tags: ["Content Validation", "Link Testing", "Cross-browser", "Responsive"],
    theme: "lavender",
    href: "https://vatsalya.org.in",
    image: vatsalyaShot,
  },
];

export const faqs = [
  {
    q: "What do you check when testing a website?",
    a: "Forms and field validation, navigation and links, content, UI and layout consistency, plus cross-browser and responsive behaviour on desktop and mobile.",
  },
  {
    q: "Which tools and frameworks do you use?",
    a: "Cypress, Selenium WebDriver and Playwright for automation; Appium for Android testing; Postman and REST API automation for APIs; Mocha and Jest; JavaScript and Python; Git, GitHub, JIRA and VS Code.",
  },
  {
    q: "Do you test AI and LLM-based products?",
    a: "Yes. I validate ML model outputs, test LLM output quality, and test prompt and agentic workflows, including multi-agent systems and the backend APIs behind them.",
  },
  {
    q: "Can you set up an automation framework from scratch?",
    a: "Yes. I have built reusable automation frameworks with Cypress and Selenium using the Page Object Model, data-driven tests and CI/CD integration with GitHub Actions.",
  },
  {
    q: "How much experience do you have, and when can you start?",
    a: "6+ years: DigiCoders Technologies (2019–2022), WsCube Tech (2023–2025) and freelance QA & AI testing since January 2026. I'm an immediate joiner.",
  },
];

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bhuvi-dev", icon: "linkedin" },
] as const;
