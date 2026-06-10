import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Anshul Kanswal",
  initials: "AK",
  url: "https://anshul.io",
  location: "Noida, India",
  locationLink: "https://www.google.com/maps/place/Noida,+Uttar+Pradesh",
  metaDescription: "Developer Advocate @HackQuest | Community Lead @Builder Base | Web3 enthusiast | Pursuing B.Tech in CSE-AIML @JSS University",
  description:
    <div>
      <div className="typewriter-container">
        <div className="typewriter-line" data-text="Debugging Dreams & Deploying Vibes."></div>
        <div className="typewriter-line" data-text="Curious by Nature, Driven by Passion."></div>
        <div className="typewriter-line" data-text="Code, Create, Inspire."></div>
        <div className="typewriter-line" data-text="Never Settling, Always Evolving."></div>
      </div>
      <div>
        <br />
        Developer Advocate @HackQuest | Community Lead @Builder Base | Web3 enthusiast | Pursuing B.Tech in CSE-AIML @JSS University 
      </div>
    </div>,
  summary:
    "I am a Computer Science Engineering student specializing in AI & ML at JSS University, Noida (expected graduation 2028). I'm passionate about Web3, AI, and community building, actively engaging with developer ecosystems. Currently, I serve as a Developer Advocate at HackQuest and a Community Lead at Builder Base, scaling tech communities and organizing nationwide hackathons.",
  avatarUrl: "/profile.jpg",
  skills: { 
    Languages: [
      "JavaScript",
      "TypeScript",
      "Python",
      "Java",
      "C++",
      "C",
      "Solidity",
      "MySQL",
      "HTML",
      "CSS"
    ],
    Frameworks: [
      "React",
      "FastAPI",
      "Node.js",
      "Remix",
      "Magic UI",
      "Gaia"
    ],
    Platforms: [
      "Linux",
      "Windows",
      
    ],
    Tools: [
      "VS Code",
      "Figma",
      "Canva",
      "PowerPoint",
      "Notion",
      "Github",
      "Medium",
    ],
    "Soft Skills": [
      "Leadership",
      "Public Speaking",
      "Problem Solving",
      "Team Collaboration",
      "Community Management",
      "Event Management"
    ]
  },
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "Anshulkanswal01@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/AnshulK-01",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/anshul-kanswal/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/AnshulKanswal01",
        icon: Icons.x,
        navbar: true,
      },
      Resume: {
        name: "Resume",
        url: "/resume.pdf",
        icon: Icons.download,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:Anshulkanswal01@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "HackQuest",
      href: "https://hackquest.io/en",
      location: "Remote",
      title: "Developer Advocate",
      logoUrl: "https://media.licdn.com/dms/image/v2/D4E0BAQGuDE8YLNwbJw/company-logo_200_200/company-logo_200_200/0/1702587639078?e=1750896000&v=beta&t=E40Ux68q8rwq8lB4XdqyVJbbHu5arsv4AqjxRebKeEE",
      start: "Nov 2024",
      end: "Present",
      description:
        "Engaging with the dynamic tech community of 7000+ folks as an Advocate at HackQuest. Learning and sharing knowledge about Web3 and AI technologies. Collaborating with like-minded individuals on exclusive events and projects.",
      badges: [],
    },
    {
      company: "IIT Bombay Techfest",
      href: "https://techfest.org/",
      location: "Remote",
      title: "North India Region Coordinator",
      logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Logo_of_Techfest%2CIIT_Bombay.jpg",
      start: "Aug 2025",
      end: "Jan 2026",
      description:
        "Led end-to-end coordination for zonal robotics workshops across 18+ colleges, acting as the primary IIT Bombay liaison with college management and organizing teams. Managed partnerships and collaborative event execution, ensuring seamless planning, logistics, and on-ground delivery across multiple regions. Represented IIT Bombay Techfest as a guest speaker and official delegate, driving brand awareness and institutional engagement. Enabled 6,000+ college students to gain hands-on exposure and education in robotics and emerging technologies.",
      badges: [],
    },
    {
      company: "Builder Base",
      href: "https://x.com/theBuilder_base",
      location: "Remote",
      title: "Community Lead",
      logoUrl: "",
      start: "May 2025",
      end: "Present",
      description:
        "Scaled Builder Base community from 700 members to 3,500+ members in 8 months, nationwide through various engagement initiatives. Organized 4 hackathons - Hackcraft 3.0, Synergix, Quantcraft, Monad Blitz (Delhi & Noida) as lead organizer with 1500+ registrations each. Hosted and moderated 20+ offline events including community meetups, expert talks, buildstation, and live workshops, hackathons. Established community partnership with 35+ existing student lead tech communities for events. And cracked brand partnership with leading web3 ecosystems such as Metamask, Vara, Movement Labs, Monad, Shardeum.",
      badges: [],
    },
    {
      company: "DevX Bharat",
      href: "https://www.devxbharat.com/",
      location: "Remote",
      title: "Community Growth Manager",
      logoUrl: "/devX (1).png",
      start: "May 2025",
      end: "July 2025",
      description:
        "Scaled DevX Bharat's Discord community to 4,000+ members nationwide through strategic engagement initiatives. Designed and executed community engagement strategies that significantly increased member participation, retention, and peer collaboration. Hosted and moderated 25+ interactive sessions, including AMAs, expert talks, pitchathons, and live workshops.",
      badges: [],
    },
  ],

  education: [
    {
      school: "JSS University, Noida",
      href: "https://jssuninoida.edu.in/",
      degree: "B.tech in Computer Science Engineering (AI & ML)",
      logoUrl: "/jss.png",
      start: "2024",
      end: "Present",
    },
    {
      school: "AVB Public School",
      href: "https://avbps.in/",
      degree: "Schooling",
      logoUrl: "/avb.png",
      start: "2010",
      end: "2024",
    },
  ],
  
  projects: [
    {
      title: "AEGIS",
      href: "https://github.com/AnshulK-01",
      dates: "2025",
      active: true,
      description:
        "Built a vibe-coding platform to build, deploy and manage autonomous on-chain AI agents using simple english prompts. Developed agent orchestration, wallet integration, and task execution workflows, telegram bot integration on the (Monad Testnet, BNBSC Testnet, Algorand Testnet).",
      technologies: [
        "Solidity",
        "Telegram Bot API",
        "FastAPI",
        "Supabase",
        "Gemini API",
        "Monad Testnet",
        "BNBSC Testnet",
        "Algorand Testnet",
        "React",
        "TypeScript",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/anshulkanswal6-dev/aegis-mon",
          icon: <Icons.github className="size-3" />,

        },
        {
          type: "Website",
          href: "https://aegisonmonad.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        }
      ],
      image: "",
      video: "",
    },
    {
      title: "Data Roots",
      href: "https://data-roots.vercel.app/",
      dates: "March 17th - 18th, 2025",
      active: true,
      description:
        "Built during EduChain Hack, it is a decentralized platform that empowers users to securely store, share, and monetize their data with full ownership and privacy using blockchain technology. Built on Educhain Testnet.",
      technologies: [
        "Solidity",
        "HTML",
        "CSS",
        "JavaScript",
        "Pinata",
        "Figma",
        "Educhain Testnet",
      ],
      links: [
        {
          type: "Website",
          href: "https://data-roots.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "MineFind",
      href: "https://github.com/yashgupta184/MineFind",
      dates: "Jan 24th - Feb 7th, 2025",
      active: true,
      description:
        "A cybersecurity project at CDAC, Noida, designed to detect and block unauthorized crypto mining activities, safeguarding system performance and security.",
      technologies: [
        "Python",
        "Flask",
        "Yara",
        "Nmap",
        "Psutil",
        "Cybersecurity",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/yashgupta184/MineFind",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "SmartFlow",
      dates: "Feb 2025",
      href: "https://www.figma.com/proto/DpClPgYIyehOjWRPaKiItO/SMARTFLOW?node-id=218-431&t=cBjt1pbKvPjvKpeY-1",
      active: true,
      description:
        "Developed a smart traffic management system during the Smart India Hackathon Grand Finale at IIIT Dharwad aimed at addressing urban congestion through streamlined vehicular movement.",
      technologies: [
        "Figma",
        "UI/UX",
        "Prototype",
        "FastAPI",
        "Pygame",
        "Tensorflow",
        "OpenCV",
        "Ethereum Testnet",
        "PostgreSQL",
        "React"
        
      ],
      links: [
        {
          type: "Figma",
          href: "https://www.figma.com/proto/DpClPgYIyehOjWRPaKiItO/SMARTFLOW?node-id=218-431&t=cBjt1pbKvPjvKpeY-1",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],

  hackathons: [
    {
      title: "Hackquest Camp-16 Winner",
      dates: "September 10, 2025",
      location: "Online",
      description:
        "Secured 1st position in (AI x Web3) cohort-16 by OG x Hackquest, out of 526 applications and 96 graduates. Won 1st Prize (Mechanical Keyboard + $50).",
      image: "https://media.licdn.com/dms/image/v2/D4E0BAQGuDE8YLNwbJw/company-logo_200_200/company-logo_200_200/0/1702587639078?e=1750896000&v=beta&t=E40Ux68q8rwq8lB4XdqyVJbbHu5arsv4AqjxRebKeEE",
      links: [],
    },
    {
      title: "EDUCHAIN Delhi Regional Hackathon",
      dates: "March 17th - 18th, 2025",
      location: "MSIT, Delhi",
      description:
        "Secured 3rd Prize ($100). Built Data Roots, a blockchain-based decentralized platform for secure data management and ownership.",
      image: "/educhain.png",
      links: [],
    },
    {
      title: "Mini Project Submission Under ISEA Phase-III",
      dates: "Jan 24th - Feb 7th, 2025",
      location: "CDAC, Noida",
      description:
        "Secured 3rd Prize (Exclusive Gifts from CDAC). Built MineFind, a cybersecurity tool to detect and block unauthorized cryptomining, ensuring system security and performance.",
      image: "/cdac.png",
      links: [],
    },
  ],
} as const;
