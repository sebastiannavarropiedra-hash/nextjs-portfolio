import yoimage from "../assets/YO.jpg";
import dashboardPreview from "../assets/user-management-dashboard-preview.svg";
// Este objeto reúne el texto y las imágenes que se muestran en el portafolio.
const INFO = {
  // Datos generales que pueden reutilizar distintas páginas.
  main: {
    title: "FullStackFolio",
    name: "Sebastian Navarro",
    email: "snpnavarro@outlook",
    logo: yoimage,
  },

  // Texto principal de la portada.
  homepage: {
    title: "Junior Full-Stack web and mobile app developer.",
    description:
      "Hi, I’m Sebastian — a full‑stack developer in the final stretch of my Computer Engineering degree. I love building web and mobile applications that are not only functional but also intuitive and enjoyable to use. My focus is on blending front‑end creativity with back‑end logic to deliver solutions that feel seamless for both users and businesses. As I continue learning and growing, I’m excited to take on new challenges, collaborate with others, and turn ideas into impactful digital experiences.",
  },

  // Información que aparece en la sección "About Me".
  about: {
    title: "About Me",
    subtitle: "Junior Full-Stack Developer · Computer Engineering Student",
    location: "Heredia, Costa Rica",
    description:
      "I'm a junior full-stack developer and Computer Engineering student based in Costa Rica. I build responsive applications with JavaScript, TypeScript, React and Next.js, connecting clear interfaces with REST APIs and authentication. Four years in technical support, customer service and quality coaching have strengthened the troubleshooting, communication and problem-solving skills I bring to software development.",
    selfie: yoimage,
  },

  // Skills grouped by the areas listed in the CV.
  skills: [
    {
      category: "Frontend",
      items: [
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "HTML5",
        "CSS3",
        "Bootstrap",
        "Responsive design",
      ],
    },
    {
      category: "Backend",
      items: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "Session authentication",
        "HTTP-only cookies",
      ],
    },
    {
      category: "Databases",
      items: ["SQL", "PostgreSQL", "Microsoft SQL Server"],
    },
    {
      category: "Tools and practices",
      items: [
        "Git",
        "GitHub",
        "ESLint",
        "npm",
        "API integration",
        "Form validation",
        "CRUD",
        "Debugging",
        "Node.js test runner",
      ],
    },
  ],

  // La lista de experiencia se muestra en el orden en que aparece aquí.
  experience: [
    {
      title: "Customer Service Specialist & SME",
      company: "Movate | Roadie-Toast",
      duration: "Aug 2024 – Present",
      description:
        "Resolve complex customer cases across phone, chat and email, coordinating with customers, vendors and internal teams.",
      highlights: [
        "Maintain customer satisfaction above 90%.",
        "Manage ticket workflows in Salesforce, Zendesk and ServiceNow while meeting response-time targets.",
        "Train new agents, contributing to a 20% reduction in onboarding time.",
      ],
    },
    {
      title: "Technical Support & Quality Coach",
      company: "Concentrix",
      duration: "May 2023 – Aug 2024",
      description:
        "Resolved iOS, macOS, software, hardware and connectivity issues while coaching agents on quality and performance.",
      highlights: [
        "Achieved a first-contact resolution rate above 85%.",
        "Coaching contributed to a 15% improvement in team performance.",
        "Maintained customer satisfaction above 90%.",
      ],
    },
    {
      title: "Production Team Lead",
      company: "Pizza Hut",
      duration: "2022 – 2023",
      description:
        "Led a production team in a high-volume restaurant environment.",
      highlights: [],
    },
    {
      title: "Receptionist",
      company: "BUA Salon",
      duration: "2019",
      description: "Customer-facing receptionist role.",
      highlights: [],
    },
  ],

  // Estudios y cursos que se muestran en la página de presentación.
  education: [
    {
      degree: "Computer Engineering",
      institution: "Universidad Hispanoamericana",
      duration: "Jan 2021 – Present",
    },
    {
      degree: "Full-Stack Web Development Certification",
      institution: "Universidad Creativa",
      duration: "Apr 2023 – Oct 2026",
    },
    {
      degree: "Advanced English Program",
      institution: "UNED",
      duration: "Completed",
    },
  ],

  languages: [
    { name: "Spanish", proficiency: "Native" },
    { name: "English", proficiency: "Advanced" },
  ],

  // Add future portfolio entries here; ProjectsContent renders each one as a card.
  projects: [
    {
      id: "user-management-dashboard",
      title: "User Management Dashboard",
      description:
        "A full-stack CRUD dashboard for managing user records, with soft deletion, reactivation, validation, and session-based access to a REST API.",
      image: dashboardPreview,
      imageAlt: "Preview of the user-management dashboard interface",
      demoHref: "/dashboard",
      repositoryHref:
        "https://github.com/sebastiannavarropiedra-hash/nextjs-portfolio",
      technologies: [
        "Next.js",
        "React",
        "Node.js",
        "Express",
        "PostgreSQL",
        "REST API",
      ],
    },
  ],
};

export default INFO;
