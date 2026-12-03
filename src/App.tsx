import { Navbar } from "./components/Navbar/Navbar";
import { HeroSection } from "./sections/Hero/HeroSection";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <HeroSection />

        <section id="work" style={{ minHeight: "100vh" }}>
          <h2>Work Section</h2>
        </section>

        <section id="about" style={{ minHeight: "100vh" }}>
          <h2>About Section</h2>
        </section>

        <section id="tech-stack" style={{ minHeight: "100vh" }}>
          <h2>Tech Stack Section</h2>
        </section>

        <section id="contact" style={{ minHeight: "100vh" }}>
          <h2>Contact Section</h2>
        </section>
      </main>
    </div>
  );
}

export default App;
