import { Icons } from "@/components/icons";
import { FileTextIcon, HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Vaibhav Verma",
  initials: "VV",
  url: "https://vaaiiibbhav.vercel.app",
  location: "Bhopal, India",

  description:
    "Final-year B.Tech Computer Science student at VIT Bhopal, building AI agents, computer vision systems and full-stack applications.",

  summary:
    "AI/ML engineer and full-stack developer graduating in 2027, with four internships and two hackathon wins. I build LLM applications (RAG, multi-agent pipelines, tool calling with human approval) on FastAPI, train PyTorch and Scikit-learn models, and ship real-time computer vision services, along with the React, Next.js and Node.js apps around them.\n\nAt MPOnline (Government of Madhya Pradesh) I trained classifiers for citizen-request triage that reached 87%+ validation accuracy, and built data pipelines that cut preprocessing latency by about 35%. CampusFlow AI won the AI Agent Track at the GSoC 2.0 Hackathon, and AEGIS took 1st place in DropHack's cybersecurity track.",

  avatarUrl: "/pfp.jpg",

  resume: {
    aiml: "/vaibhav-verma-resume-ai-ml.pdf",
    fullstack: "/vaibhav-verma-resume-full-stack.pdf",
  },

  skills: [
    {
      category: "Languages",
      items: ["Python", "TypeScript", "JavaScript", "Java", "C++", "SQL"],
    },
    {
      category: "AI & LLMs",
      items: ["LangGraph", "LangChain", "RAG", "Qdrant", "Claude API", "Groq", "AI Agents", "Prompt Engineering"],
    },
    {
      category: "Machine Learning & Vision",
      items: ["PyTorch", "Scikit-learn", "Keras", "Pandas", "NumPy", "OpenCV", "MediaPipe", "DeepFace"],
    },
    {
      category: "Web & Backend",
      items: ["React", "Next.js", "Node.js", "Express", "FastAPI", "Tailwind CSS", "Socket.io", "WebRTC"],
    },
    {
      category: "Data & DevOps",
      items: ["PostgreSQL", "MongoDB", "Supabase", "Docker", "AWS", "Git", "Linux"],
    },
  ],

  availability: {
    status: "Available",
    message: "Open to AI/ML and software engineering roles and internships",
  },

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home", external: false },
    { href: "/blog", icon: NotebookIcon, label: "Blog", external: false },
    {
      href: "/vaibhav-verma-resume-ai-ml.pdf",
      icon: FileTextIcon,
      label: "Résumé",
      external: true,
    },
  ],

  contact: {
    email: "code.vaibhavverma@gmail.com",

    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/vaaiiibbhav",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/vaibhav-verma-905a1b270/",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:code.vaibhavverma@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "CodeAlpha",
      title: "Full-Stack Web Development Intern",
      location: "Remote",
      logoUrl: "",
      start: "Aug 2026",
      end: "Sep 2026",
      description:
        "Built two real-time apps in one month: a collaborative Kanban board (Next.js, Node.js, Socket.io, MongoDB) that syncs card updates live across users, and a WebRTC video-calling app with peer-to-peer file sharing and a live whiteboard. Received a Letter of Recommendation.",
    },
    {
      company: "Campus Bites",
      title: "Full-Stack Development Intern / Tech Lead",
      location: "Remote",
      logoUrl: "",
      start: "Jul 2026",
      end: "Sep 2026",
      description:
        "Built REST APIs, authentication, authorization and middleware for a live food-ordering product (web and app). Led a cross-functional team, optimized the transactional ordering logic and enforced peer-reviewed delivery standards.",
    },
    {
      company: "MPOnline Limited (Government of Madhya Pradesh)",
      title: "AI/ML & Software Engineering Intern",
      location: "Remote",
      logoUrl: "",
      start: "May 2026",
      end: "Jul 2026",
      description:
        "Trained multi-class classifiers (Scikit-learn, PyTorch) for citizen-request triage, reaching 87%+ validation accuracy. Built Pandas and NumPy pipelines that cut preprocessing latency by about 35%, and MVC/REST backend components for citizen-facing portals.",
    },
    {
      company: "ServiceNow Virtual Internship (AICTE & SmartBridge)",
      title: "Platform Engineering Intern",
      location: "Virtual",
      logoUrl: "",
      start: "May 2026",
      end: "May 2026",
      description:
        "Automated incident routing in Flow Designer, built Platform Analytics dashboards and ATF regression tests, completed the Agentic AI module and earned the ServiceNow Micro Certification.",
    },
  ],

  achievements: [
    {
      title: "Winner, AI Agent Track",
      event: "GSoC 2.0 Hackathon, VIT Bhopal",
      project: "CampusFlow AI",
    },
    {
      title: "1st Place, Cybersecurity Track",
      event: "DropHack (Paytm)",
      project: "AEGIS",
    },
    {
      title: "1st Place, DSA Tussle",
      event: "College data structures and algorithms contest",
      project: "",
    },
  ],

  certifications: [
    "AWS Solutions Architect & Cloud Practitioner Essentials (NASSCOM FutureSkills Prime)",
    "NPTEL Introduction to Machine Learning (IIT Madras)",
    "IBM Machine Learning with Python",
    "IBM Deep Learning & Neural Networks with Keras",
    "ServiceNow Micro Certification",
    "Meta Front-End Development",
    "Google Computer Networking",
  ],

  education: [
    {
      school: "Vellore Institute of Technology, Bhopal",
      href: "https://vitbhopal.ac.in",
      degree: "B.Tech in Computer Science and Engineering",
      logoUrl:
        "https://upload.wikimedia.org/wikipedia/en/thumb/c/c5/Vellore_Institute_of_Technology_seal_2017.svg/250px-Vellore_Institute_of_Technology_seal_2017.svg.png",
      start: "2023",
      end: "2027",
    },
    {
      school: "Aster Public School",
      href: "https://grnoida.asterinstitutions.com/",
      degree: "CBSE, Class XII (PCM)",
      logoUrl: "/asterlogo.png",
      start: "2022",
      end: "2023",
    },
  ],

  pprojects: [
    {
      title: "Urban Grocer",
      href: "https://urban-grocer-grocery-delivery-platf.vercel.app/",
      dates: "2025",
      active: true,
      description:
        "A full-featured grocery delivery platform with real-time inventory, cart management, and seamless checkout experience. Built with a modern tech stack and deployed on Vercel.",
      technologies: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Tailwind CSS",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/vaaiiibbhav/UrbanGrocer-Grocery-Delivery-Platform",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://urban-grocer-grocery-delivery-platf.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/urbangrocer.jpg",
      video: "",
    },

    {
      title: "FitPal — Fitness Tracker",
      href: "https://fitpal2026-frontend-59gy.vercel.app/",
      dates: "11 2024",
      active: true,
      description:
        "Developed FitPal — track nutrition, calculate BMI, suggest exercises based on goals, and visualize progress via graphs. Features a responsive UI and integrated backend services.",
      technologies: [
        "MongoDB",
        "Express",
        "React",
        "Node.js",
        "Tailwind CSS",
        "GSAP",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/vaaiiibbhav/Fitpal2026",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://fitpal2026-frontend-59gy.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/fitpal.png",
      video: "",
    },

    {
      title: "Secure-OSINT-FaceID",
      href: "https://github.com/vaaiiibbhav/Secure-OSINT-FaceID",
      dates: "2026",
      active: true,
      description:
        "OSINT-driven facial identification system developed under the EPICS framework. Integrates Computer Vision with Open-Source Intelligence to identify individuals and automatically trigger web-scraping for unrecognized faces, with dedicated modules for consent management and audit logging.",
      technologies: [
        "Python",
        "MediaPipe",
        "OpenCV",
        "PyTorch",
        "TensorFlow",
        "Keras",
        "scikit-learn",
        "Selenium",
        "BeautifulSoup",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/vaaiiibbhav/Secure-OSINT-FaceID",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/osint.jpg",
      video: "",
    },

    {
      title: "NeuroVision — Brain Tumor Detection",
      href: "#",
      dates: "04 2025",
      active: true,
      description:
        "Developed a machine learning model to process .nifty MRI scans and detect brain tumors using the official BRATS dataset. Implemented preprocessing pipeline with NiBabel, NumPy, and OpenCV.",
      technologies: ["Python", "PyTorch", "TensorFlow", "NiBabel", "NumPy", "OpenCV"],
      links: [
        {
          type: "Source",
          href: "https://github.com/vaaiiibbhav/NeuroVision",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },

    {
      title: "Equipment Parameter Insights",
      href: "https://github.com/vaaiiibbhav/FOSSEE-Equipment-Parameter-Insights",
      dates: "11 2025",
      active: true,
      description:
        "A powerful hybrid application (Web + Desktop) for analyzing, visualizing, and reporting chemical equipment data. Features automated reporting and interactive data charts.",
      technologies: [
        "Django + DRF",
        "React + Chart.js",
        "Pandas",
        "PyQt5",
        "ReportLab",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/vaaiiibbhav/FOSSEE-Equipment-Parameter-Insights",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
} as const;
