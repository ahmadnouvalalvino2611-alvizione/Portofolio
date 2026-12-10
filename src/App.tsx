import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechMarquee from "./components/TechMarquee";
import Hobbies from "./components/Hobbies";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import PageLoader from "./components/PageLoader";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import { supabase } from "./lib/supabase";

function PortfolioApp() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".scroll-text-reveal");
    sections.forEach((section) => section.classList.add("reveal-ready"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell min-h-screen overflow-y-auto">
      <PageLoader isVisible={isLoading} />
      <a className="skip-link" href="#main-content">Lewati ke konten</a>
      <Navbar />
      <main id="main-content" className="pt-20">
        <Hero />
        <TechMarquee />
        <Hobbies />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function AdminGuard() {
  const [isChecking, setIsChecking] = useState(Boolean(supabase));
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    void supabase.auth.getSession().then(({ data }) => {
      setIsAuthenticated(Boolean(data.session));
      setIsChecking(false);
    });
  }, []);

  if (isChecking) return <main className="admin-shell grid min-h-screen place-items-center text-sm text-[#a5a39b]">Memeriksa sesi admin...</main>;
  return isAuthenticated ? <AdminDashboard /> : <Navigate to="/admin/login" replace />;
}

function App() {
  return <Routes>
    <Route path="/" element={<PortfolioApp />} />
    <Route path="/admin/login" element={<AdminLogin />} />
    <Route path="/admin" element={<AdminGuard />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}

export default App;
