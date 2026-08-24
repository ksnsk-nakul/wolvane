import "./App.css";

import SEO from "./components/SEO.tsx";
import InteractiveBackground from "./components/InteractiveBackground.tsx";
import ThemeProvider from "@/context/ThemeContext.tsx";
import ThemeToggle  from "@/components/ThemeToggle.tsx";
import NavBar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import Services from "./components/Services.tsx";
import Projects from "./components/Projects.tsx";
import Skills from "./components/Skills.tsx";
import Education from "./components/Education.tsx";
import Contact from "./components/Contact.tsx";
import Footer from "./components/Footer.tsx";

function App() {
  return (
    <>
      <SEO
        title="KSNSK"
        description="Laravel Developer with 2+ years of production experience building and maintaining live, revenue-critical systems"
        image="/favicon.svg"
      />
      <ThemeProvider>
        <div className="relative min-h-screen text-foreground selection:bg-primary/30">
        <InteractiveBackground />
          <NavBar />
          <Hero />
          <div className="ticks"></div>
          <Services />
          <div className="ticks"></div>
          <Projects />
          <div className="ticks"></div>
          <Skills />
          <div className="ticks"></div>
          <Education />
          <div className="ticks"></div>
          <Contact />
          <div className="ticks"></div>
          <Footer />
        </div>
      </ThemeProvider>
    </>
  );
}

export default App;
