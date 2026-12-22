import "./App.css";

import SEO from "./components/SEO.tsx";
import InteractiveBackground from "./components/InteractiveBackground.tsx";
import ThemeProvider from "@/context/ThemeContext.tsx";
import ThemeToggle  from "@/components/ThemeToggle.tsx";
import NavBar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
// import Services from "./components/Services.tsx";
import Projects from "./components/Projects.tsx";
import TechnicalSkills from "./components/TechnicalSkills.tsx";
import AdditionalSkills from "./components/AdditionalSkills.tsx";
import Education from "./components/Education.tsx";
import Certificates from "./components/Certificates.tsx";
import Contact from "./components/Contact.tsx";
import Footer from "./components/Footer.tsx";

import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import {faEnvelope} from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { Server, Cloud, Globe, GitBranch, Wrench, Braces, Database, SquareChartGantt } from "lucide-react";

interface SocialItem {
  platform: string;
  src: string;
  icon: IconDefinition;
  target?: string;
}

interface Project {
  name: string;
  category: string;
  tags: string[];
  points: string[];
}

interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

interface CertificateItem {
  skill: string;
  platform: string;
  src?: string;
  image: string;
}

interface SkillGroup {
  label: string;
  icon: React.ElementType;
  items: string[];
}

const socialLinks: SocialItem[] = [
  {
    platform: "GitHub",
    src: "https://github.com/ksnsk-nakul",
    icon: faGithub,
  },
  {
    platform: "LinkedIn",
    src: "https://linkedin.com/in/nakul-sri-kuber-384233193",
    icon: faLinkedin,
  },
  {
    platform: "Email",
    src: "mailto:ksnsk2001@gmail.com",
    icon: faEnvelope,
  }
];

const projects: Project[] = [
  {
    name: "Dreweel",
    category: "Delivery Platform",
    tags: ["Vehicle Filtering", "Laravel", "Optimization"],
    points: [
      "Maintained and extended Delivery Service modules supporting category-based vehicle filtering.",
      "Improved service assignment accuracy and system responsiveness through optimized filtering logic.",
    ],
  },
  {
    name: "Babel Ride",
    category: "Ride Hailing",
    tags: ["Allocation Engine", "Safety Systems", "Core Logic"],
    points: [
      "Developed and enforced gender-restricted ride allocation logic while preserving existing driver assignment rules.",
      "Ensured feature reliability without impacting core booking stability.",
    ],
  },
  {
    name: "GoParcel",
    category: "Logistics & Payments",
    tags: ["DragonPay", "Checkout", "Payment Gateway"],
    points: [
      "Integrated Dragon Pay web checkout page for Taxi, Delivery, and Subscription charges.",
      "Handled the checkout flow per requirements and managed payment flow in a secure and optimized way.",
    ],
  },
  {
    name: "Restart",
    category: "Transport & Routing",
    tags: ["Google Routes API", "Fixed Fares", "Maps Migration"],
    points: [
      "Developed and deployed a Zone Fixed Fare feature on top of existing pricing for connecting two zones.",
      "Migrated routing from Google Maps' legacy Places and Directions APIs to Places New and Routes APIs.",
    ],
  },
  {
    name: "Inga",
    category: "Authentication Services",
    tags: ["SMS Gateway", "OTP Auth", "Coding Mantra"],
    points: [
      "Integrated an SMS gateway (Coding Mantra) and used it for OTP authentication.",
      "Ensured feature reliability without impacting core booking stability.",
    ],
  },
];

const technicalSkills: SkillGroup[] = [
  {
    label: "Python",
    icon: Braces,
    items: ["Pandas", "NumPy", "Matplotlib", "Seaborn"],
  },
  {
    label: "SQL",
    icon: Database,
    items: ["CTE Queries", "Window Functions", "Subqueries", "Joins", "Aggregation", "Azure SQL Database", "PostgreSQL", "MySQL", "SQLite", "DuckDB"],
  },
  {
    label: "Visualization & Reporting",
    icon: SquareChartGantt,
    items: ["Tableau","Notebook Dashboards"],
  },
  {
    label: "Version Control",
    icon: GitBranch,
    items: ["Git", "GitHub"],
  },
];

const additionalSkills: SkillGroup[] = [
  {
    label: "Backend & Frameworks",
    icon: Server,
    items: ["PHP", "Laravel (Eloquent, Artisan)", "RESTful APIs", "MySQL", "Node.js"],
  },
  {
    label: "Cloud & DevOps",
    icon: Cloud,
    items: [
      "Apache",
      "SSL/TLS (Certbot)",
      "Domain & Subdomain Admin",
      "AWS EC2",
      "Google Cloud Storage",
      "Linux Server Admin",
    ],
  },
  {
    label: "Frontend & Web Tech",
    icon: Globe,
    items: ["JavaScript", "Vue.js", "Inertia.js", "Bootstrap", "HTML5", "CSS3"],
  },
  {
    label: "Version Control",
    icon: GitBranch,
    items: ["Git", "GitHub"],
  },
  {
    label: "Developer Tools",
    icon: Wrench,
    items: ["Composer", "Postman", "NPM"],
  },
];

const educationData: EducationItem[] = [
  {
    degree: "B.E. in Electronics and Communication Engineering",
    institution: "Sri Ramakrishna Institute of Technology",
    location: "Coimbatore, Tamil Nadu",
    period: "2019 – 2023",
  },
];

const certificateData: CertificateItem[] = [
  {
    skill: "Python",
    platform: "HackerRank",
    src: "https://www.hackerrank.com/certificates/19517aa45cde",
    image: "/python.png",
  },
  {
    skill: "SQL",
    platform: "HackerRank",
    src: "https://www.hackerrank.com/certificates/50faadd1ffed",
    image: "/sql.png",
  },
  {
    skill: "Pandas",
    platform: "Kaggle",
    image: "/pandas.png",
  },
  {
    skill: "Data Visualization",
    platform: "Kaggle",
    image: "/data-visualization.png",
  }
];



function App() {
  return (
    <>
      <SEO
        title="KSNSK"
        description="Laravel Developer with 2+ years of production experience building and maintaining live, revenue-critical systems"
        image="/favicon.svg"
      />
      <ThemeProvider>
        <div className="relative min-h-screen text-foreground selection:bg-primary/30 overflow-visible">
          <InteractiveBackground />
          <NavBar />
          <Hero social={socialLinks} />
          {/* <Services /> */}
          <Projects projects={projects} />
          <TechnicalSkills technicalSkills={technicalSkills} />
          <AdditionalSkills additionalSkills={additionalSkills} />
          <Education educationData={educationData} />
          <Certificates certificateData={certificateData} />
          <Contact social={socialLinks} />
          <Footer social={socialLinks} />
          <ThemeToggle />
        </div>
      </ThemeProvider>
    </>
  );
}

export default App;
