import { siteConfig } from "@/config/site";
import type { Project, Experience } from "@/types";

export const studies = [
  {
    id: "mysapienta",
    title: "MySapienta",
    context: "Co-founder & Engineer · Education",
    summary: "A cloud school management platform for Ghanaian schools. Fees, results and parent updates run in one system that works on any phone.",
    detail: "I co-founded MySapienta. I built Otti study help, the admin assistant, adaptive career guidance and the Google Classroom, Moodle and Canvas integrations.",
    href: "https://mysapienta.com",
    action: "Visit MySapienta",
  },
  {
    id: "research",
    title: "AI research workspace",
    context: "Antipodean Labs / MCB · Research",
    summary: "I built a workspace where brand teams can ask questions across consumer tests, documents and data from seven connected tools.",
    detail: "Teams can turn their findings into reports without switching between those tools. On a separate platform for a venture capital fund, I built semantic search, a voice assistant and an email agent that files founder updates.",
  },
  {
    id: "bus",
    title: "Campus bus tracker",
    context: "University of Cape Coast · IoT",
    summary: "For our final-year project, my team put live campus bus locations on a map students could open on their phones.",
    detail: "GPS devices built with Arduino and C++ sent positions over LoRaWAN to a Raspberry Pi gateway running ChirpStack. A Node.js server passed the updates to a React map. We built the system together in 2023.",
    href: "https://github.com/seths10/Bus-Tracking-System-2023",
    action: "View code",
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Quotes Generator",
    description: "Generate a random quote with a click of a button.",
    imageUrl: "/images/projects/quote.png",
    githubUrl: "https://github.com/seths10/Quotes-Generator",
    liveUrl: "https://seths10.github.io/Quotes-Generator",
  },
  {
    id: 2,
    title: "Task Clocked",
    description: "Plan your day around a 24-hour clock.",
    imageUrl: "/images/projects/task-clocked.png",
    githubUrl: "https://github.com/seths10/task-clock",
    liveUrl: "https://task-clocked.vercel.app",
  },
  {
    id: 3,
    title: "Personal Portfolio",
    description: "My personal portfolio website built with Next.js and Tailwind CSS",
    imageUrl: "/images/projects/portfolio.png",
    githubUrl: "https://github.com/seths10/portfolio",
    liveUrl: siteConfig.url,
  },
];

export const experiences: Experience[] = [
  {
    id: 1,
    companyOrOrganization: "MySapienta",
    position: "Co-founder & Engineer",
    present: true,
    joinDate: "Jun 2026",
    location: "Ghana",
    achievements: ["I co-founded a cloud school management platform used by 100+ schools in Ghana. I built Otti study help, the admin assistant, career guidance and the Google Classroom, Moodle and Canvas integrations."],
  },
  {
    id: 7,
    companyOrOrganization: "Antipodean Labs / MCB",
    position: "Software Engineer",
    present: true,
    joinDate: "Nov 2024",
    location: "Remote, New Zealand",
    achievements: [
      "I built AI search, voice and email tools for a venture fund and a research workspace for brand teams.",
      "For Plutus Media, I built campaign planning, analytics, AI reporting and a pipeline that flags negative TikTok comments. For Lore Machine, I built subscriptions, usage limits, account management and launch pages.",
    ],
  },
  {
    id: 8,
    companyOrOrganization: "AmaliTech",
    companyLogo: "/images/companies/amalitech.png",
    position: "Software Engineer · National Service",
    present: false,
    joinDate: "Nov 2023",
    exitDate: "Sep 2024",
    achievements: ["Another engineer and I built a shared design system of reusable interface components."],
    location: "Accra, Ghana",
  },
  {
    id: 2,
    companyOrOrganization: "Opin Technologies",
    position: "Software Engineer · Part-time",
    achievements: ["I worked across the front and back end, building the DOSH self-service support portal with one other engineer."],
    present: false,
    joinDate: "Dec 2022",
    exitDate: "Jan 2024",
    location: "Remote",
  },
  {
    id: 3,
    companyOrOrganization: "Kraado",
    position: "Contract Software Engineer",
    companyLogo: "/images/companies/kraado.jpg",
    present: false,
    joinDate: "Dec 2022",
    exitDate: "Feb 2023",
    location: "Remote",
  },
  {
    id: 4,
    companyOrOrganization: "turntabl",
    position: "Software Engineering Intern",
    present: false,
    joinDate: "Jun 2022",
    exitDate: "Aug 2022",
    location: "Ridge West, Ghana",
    achievements: ["I drew interactive SVG floor plans for booking desks, added multi-seat reservations, tested APIs and components and fixed responsive layouts."],
  },
];

export const skills = {
  Languages: "TypeScript, JavaScript, Python, Go, C, C++, Java, Dart, MicroPython",
  AI: "Language models, agents, semantic search, voice interfaces, on-device object detection with TensorFlow Lite",
  Web: "React, Next.js, Vue, Nuxt, Angular, Tailwind CSS, Node.js, Gin, REST APIs, Prisma, MongoDB, Supabase, Redis, multi-tenant SaaS, subscription billing",
  "Devices & mobile": "LoRaWAN, ChirpStack, Raspberry Pi, Arduino, GPS, Flutter, Firebase",
  Practice: "Git, GitHub, API and UI testing, Figma, design systems, technical writing",
};

export const certifications = [
  ["Foundations: Data, Data, Everywhere", "Google", "May 2021", "84EAE2F6Y2F4"],
  ["Machine Learning", "Stanford Online · Andrew Ng", "Feb 2021", "CBHF8NPGWKJU"],
  ["Crash Course on Python", "Google", "Oct 2020", "7EPEURJQV3ZU"],
  ["AI For Everyone", "DeepLearning.AI", "Jun 2020", "WC85W27MD2DR"],
];

export const platform = {
  lead: "MySapienta is a cloud school management platform for schools in Ghana. It runs fees, student records, results and parent communication in one system that works on any phone, including phones that can't go online, through USSD and SMS.",
  figures: [["100+", "schools onboarded"], ["25,000+", "students managed"]],
  groups: [
    ["Fees and finance", "MoMo, USSD and card payments through Paystack, fee reminders, payroll, budgets, a school shop and event tickets."],
    ["Academics", "Report cards, results and rankings, auto-marked quizzes, timetable generation, attendance and a school calendar."],
    ["Parents and communication", "A parent app, SMS, email and WhatsApp updates, staff chat and a digital noticeboard."],
    ["AI (Otti)", "An assistant for staff and students on web and WhatsApp, with step-by-step study help and career guidance."],
    ["Student life and admin", "Student records, health and behaviour reports, exeats, library, inventory, e-voting and an alumni network."],
    ["Integrations", "Google Classroom, Moodle and Canvas."],
  ],
  role: "I co-founded MySapienta and work as an engineer. I built Otti study help, the admin assistant, adaptive career guidance and the Google Classroom, Moodle and Canvas integrations.",
  href: "https://mysapienta.com",
} as const;
