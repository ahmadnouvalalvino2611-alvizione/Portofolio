import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Hobbies from "./components/Hobbies";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen overflow-y-auto bg-[#080d1c] text-[#f8fafc]">
      <Navbar />
      <main>
        <Hero />
        <Hobbies />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
