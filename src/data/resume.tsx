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
      company: "MPOnline Limited",
      title: "AI/ML & Software Engineering Intern · Government of Madhya Pradesh",
      location: "Remote",
      logoUrl: "",
      start: "May 2026",
      end: "Jul 2026",
      description:
        "Trained multi-class classifiers (Scikit-learn, PyTorch) for citizen-request triage, reaching 87%+ validation accuracy. Built Pandas and NumPy pipelines that cut preprocessing latency by about 35%, and MVC/REST backend components for citizen-facing portals.",
    },
    {
      company: "ServiceNow",
      title: "Platform Engineering Intern · Virtual Internship (AICTE & SmartBridge)",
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
      title: "AEGIS: Ransomware Defence",
      href: "https://github.com/Ankit-singh-dot/Ransomware",
      dates: "Aug 2026",
      active: true,
      description:
        "**1st place, DropHack cybersecurity track.** Detects ransomware by the Shannon entropy of file writes instead of signatures, cuts the infected container off the network, kills the hostile processes and restores files from a clean snapshot. Live threat scores and containment logs stream to a Next.js console over SSE.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Docker API", "SSE"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Ankit-singh-dot/Ransomware",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Demo",
          href: "https://youtu.be/KQ5bLMOQMSo",
          icon: <Icons.youtube className="size-3" />,
        },
      ],
      image: "/aegis.jpg",
      video: "",
    },

    {
      title: "Secure-OSINT-FaceID",
      href: "https://github.com/vaaiiibbhav/Secure-OSINT-FaceID",
      dates: "Jan 2026",
      active: true,
      description:
        "Privacy-first smart doorbell. A FastAPI service streams 5 FPS camera frames through MediaPipe and DeepFace, matches faces by ArcFace embeddings and runs 3D liveness checks to block photo spoofing. Public-web lookups on unknown visitors run only after an operator approves them.",
      technologies: ["Python", "FastAPI", "MediaPipe", "DeepFace", "React", "Selenium"],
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
      title: "CampusFlow AI",
      href: "https://github.com/vaaiiibbhav/TeamVoices38-Vaibhav",
      dates: "Aug 2026",
      active: true,
      description:
        "**Winner, AI Agent Track, GSoC 2.0 Hackathon.** A LangGraph helpdesk agent that answers campus policy questions only from official PDFs, citing the document, page and section for every sentence. A computed confidence score decides whether to answer, clarify or escalate to staff, and actions such as emails run only after hash-verified staff approval.",
      technologies: ["LangGraph", "FastAPI", "Qdrant", "PostgreSQL", "Next.js", "Groq"],
      links: [
        {
          type: "Source",
          href: "https://github.com/vaaiiibbhav/TeamVoices38-Vaibhav",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Demo",
          href: "https://drive.google.com/file/d/15LtQr2D734r5H_5LYQpEc85Qbnd-awy2/view?usp=drive_link",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },

    {
      title: "SentriX",
      href: "https://github.com/vaaiiibbhav/SentriX",
      dates: "Jun 2026",
      active: true,
      description:
        "Multi-agent compliance assessment. A 7-agent LLM pipeline scores policy documents against 6 ISO standards in parallel and streams live progress over SSE. A 3-tier hybrid scoring engine (ML, then Groq LLM, then NLP fallback) lets an assessment finish even when a model fails.",
      technologies: ["TypeScript", "React", "Express", "Claude API", "Groq", "SSE"],
      links: [
        {
          type: "Source",
          href: "https://github.com/vaaiiibbhav/SentriX",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },

    {
      title: "UrbanGrocer",
      href: "https://urban-grocer-grocery-delivery-platf.vercel.app/",
      dates: "Mar 2025",
      active: true,
      description:
        "Full-stack grocery store with a product catalogue, cart, checkout, live order tracking and real-time chat. Atomic checkout-state handling keeps orders consistent, and MongoDB indexing keeps product lookups under 100 ms.",
      technologies: ["Next.js", "Node.js", "Express", "MongoDB"],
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
      title: "FitPal",
      href: "https://fitpal2026-frontend-59gy.vercel.app/",
      dates: "Nov 2024",
      active: true,
      description:
        "MERN fitness tracker with JWT authentication. Logs nutrition, calculates BMI, suggests exercises for a goal and charts progress over time.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "JWT", "GSAP"],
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
      title: "NeuroVision",
      href: "",
      dates: "Apr 2025",
      active: true,
      description:
        "Deep-learning model that detects brain tumours in NIfTI MRI scans from the official BraTS dataset, with a preprocessing pipeline built on NiBabel, NumPy and OpenCV.",
      technologies: ["Python", "PyTorch", "TensorFlow", "NiBabel", "NumPy", "OpenCV"],
      links: [

      ],
      image: "",
      video: "",
    },
  ],
} as const;
