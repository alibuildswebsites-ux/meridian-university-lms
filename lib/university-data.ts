export const UNIVERSITY = {
  name: "Meridian University",
  shortName: "Meridian",
  tagline: "A place to think bigger.",
  location: "Campus location to be confirmed",
  email: "admissions@meridian.example",
  phone: "+00 000 000 0000",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://meridian-university-lms.vercel.app",
  description: "A connected university experience built around curious minds, meaningful research, and the work that moves society forward.",
} as const;

export type ProgrammeLevel = "Undergraduate" | "Postgraduate" | "Professional";
export type Programme = {
  slug: string;
  code: string;
  title: string;
  school: string;
  level: ProgrammeLevel;
  duration: string;
  mode: "On campus" | "Hybrid";
  credits: number;
  summary: string;
  outcomes: string[];
  featured?: boolean;
};

export const PROGRAMMES: Programme[] = [
  { slug: "computer-science", code: "BSC-CS", title: "Computer Science", school: "School of Computing", level: "Undergraduate", duration: "4 years", mode: "On campus", credits: 132, summary: "Build the foundations of modern computing, from algorithms and intelligent systems to secure software and human-centred products.", outcomes: ["Design and evaluate reliable software systems", "Apply data structures, algorithms, and AI methods", "Work across product, research, and engineering teams"], featured: true },
  { slug: "business-administration", code: "BBA", title: "Business Administration", school: "School of Business", level: "Undergraduate", duration: "4 years", mode: "Hybrid", credits: 128, summary: "Connect strategic thinking with finance, leadership, marketing, and the practical decisions that shape modern organisations.", outcomes: ["Interpret financial and market information", "Build evidence-led business strategies", "Lead teams and manage complex projects"], featured: true },
  { slug: "electrical-engineering", code: "BSC-EE", title: "Electrical Engineering", school: "School of Engineering", level: "Undergraduate", duration: "4 years", mode: "On campus", credits: 136, summary: "Explore circuits, embedded systems, energy, and intelligent infrastructure through rigorous theory and applied studio work.", outcomes: ["Model and test electrical systems", "Develop embedded and control solutions", "Evaluate safety, sustainability, and performance"], featured: true },
  { slug: "data-science", code: "MSC-DS", title: "Applied Data Science", school: "School of Computing", level: "Postgraduate", duration: "2 years", mode: "Hybrid", credits: 36, summary: "Turn complex data into defensible decisions through statistical reasoning, machine learning, and responsible deployment.", outcomes: ["Build reproducible analytical workflows", "Evaluate machine learning models", "Communicate insights for real decisions"] },
  { slug: "psychology", code: "BSC-PSY", title: "Psychology", school: "School of Social Sciences", level: "Undergraduate", duration: "4 years", mode: "On campus", credits: 126, summary: "Study behaviour, cognition, development, and society with a strong grounding in research methods and ethical practice.", outcomes: ["Assess behavioural and cognitive research", "Interpret evidence and research methods", "Apply ethical and inclusive perspectives"] },
  { slug: "innovation-design", code: "BA-ID", title: "Innovation & Experience Design", school: "School of Creative Practice", level: "Professional", duration: "18 months", mode: "Hybrid", credits: 30, summary: "Bring research, storytelling, prototyping, and systems thinking together to create useful digital and physical experiences.", outcomes: ["Map needs and design opportunities", "Prototype and validate concepts", "Present design decisions with clarity"] },
];

export const ACADEMIC_AREAS = [
  { code: "01", title: "Computing & Data", description: "Software, artificial intelligence, data science, and the digital systems shaping tomorrow." },
  { code: "02", title: "Business & Leadership", description: "Finance, strategy, entrepreneurship, and responsible organisational leadership." },
  { code: "03", title: "Engineering", description: "Applied science, intelligent infrastructure, electronics, and sustainable systems." },
  { code: "04", title: "Social Sciences", description: "Human behaviour, culture, policy, and research that strengthens communities." },
  { code: "05", title: "Creative Practice", description: "Design, communication, and the tools to make ideas useful in the world." },
  { code: "06", title: "Professional Learning", description: "Focused pathways for people building expertise throughout their careers." },
];

export const UNIVERSITY_EVENTS = [
  { date: "12", month: "JAN", title: "Spring term orientation", category: "Academic calendar", time: "09:30 · Main forum" },
  { date: "18", month: "JAN", title: "Research ideas open studio", category: "Research & innovation", time: "14:00 · Discovery lab" },
  { date: "26", month: "JAN", title: "Applicant information session", category: "Admissions", time: "11:00 · Online session" },
];

export const ADMISSION_STEPS = [
  { number: "01", title: "Explore your programme", body: "Compare programme focus, entry requirements, duration, and learning format." },
  { number: "02", title: "Prepare your application", body: "Gather your academic records, identification, statement, and any programme-specific materials." },
  { number: "03", title: "Submit for review", body: "Complete the application and follow the admissions team's instructions for the selected intake." },
  { number: "04", title: "Plan your next step", body: "Review your decision, confirm your place, and prepare for orientation." },
];

export const CONTACT_CHANNELS = [
  { label: "Admissions", value: UNIVERSITY.email, note: "Replace with the verified admissions mailbox before launch." },
  { label: "Telephone", value: UNIVERSITY.phone, note: "Placeholder number. Do not publish until confirmed." },
  { label: "Campus", value: UNIVERSITY.location, note: "Campus address and map location are awaiting institutional details." },
];
