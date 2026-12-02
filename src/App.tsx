import { Navbar } from "./components/Navbar/Navbar";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <section id="hero" style={{ minHeight: "100vh", paddingTop: "120px" }}>
          <h1>Hero Section</h1>
        </section>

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
