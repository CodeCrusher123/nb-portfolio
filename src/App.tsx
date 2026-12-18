import { Navbar } from "./components/Navbar/Navbar";
import { HeroSection } from "./sections/Hero/HeroSection";
import { ProjectsSection } from "./sections/Projects/ProjectSection";
import { SkillCarousel } from "./sections/Skills/SkillCarousel";
import { AboutSection } from "./sections/About/AboutSection";
import { ContactSection } from "./sections/Contact/ContactSection";

const DESKTOP_QUERY = "(min-width: 901px)";

export function subscribeToDesktop(callback: () => void) {
  const mediaQuery = window.matchMedia(DESKTOP_QUERY);

  mediaQuery.addEventListener("change", callback);

  return () => {
    mediaQuery.removeEventListener("change", callback);
  };
}

export function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

export function getServerDesktopSnapshot() {
  return false;
}

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <HeroSection />

        <ProjectsSection />

        <AboutSection />

        <SkillCarousel />

        <ContactSection />
      </main>
    </div>
  );
}

export default App;
