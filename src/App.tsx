import React, { Component, ErrorInfo, ReactNode, useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackgroundFX from "./components/BackgroundFX";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Team from "./pages/Team";
import Blogs from "./pages/Blogs";
import Contact from "./pages/Contact";
import ContactSuccess from "./pages/ContactSuccess";
import ServiceDetail from "./pages/ServiceDetail";
import BlogPost from "./pages/BlogPost";
import Careers from "./pages/Careers";
import CareerDetail from "./pages/CareerDetail";
import NotFound from "./pages/NotFound";

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Sociesto app crashed:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-lg px-6 py-24 text-center">
          <p className="font-georgia text-2xl font-bold text-ink">Something went wrong.</p>
          <p className="mt-2 text-sm text-ink/60">
            Please refresh the page. If this keeps happening, check the browser console for details.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function PageShell({ children }: { children: React.ReactNode }) {
  return <div id="main-content" tabIndex={-1} className="page-shell">{children}</div>;
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

function safeSessionFlag(): boolean {
  try {
    return typeof window !== "undefined" && sessionStorage.getItem("sociesto-loaded") === "1";
  } catch {
    return false;
  }
}

function markSessionFlag() {
  try {
    sessionStorage.setItem("sociesto-loaded", "1");
  } catch {
    // Storage unavailable
  }
}

function LoaderScreen() {
  const alreadyShown = safeSessionFlag();
  const [phase, setPhase] = useState<"load" | "reveal" | "done">(alreadyShown ? "done" : "load");
  const dialRef = useRef<SVGCircleElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  const radius = 46;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    if (alreadyShown) return;
    markSessionFlag();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.style.overflow = "hidden";

    if (reduceMotion) {
      if (dialRef.current) dialRef.current.style.strokeDashoffset = "0";
      if (percentRef.current) percentRef.current.textContent = "100%";
      setPhase("done");
      document.body.style.overflow = "";
      return;
    }

    const start = performance.now();
    const duration = 900;
    let raf: number;
    let toReveal: number;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.floor(eased * 100);
      if (dialRef.current) dialRef.current.style.strokeDashoffset = String(circumference * (1 - pct / 100));
      if (percentRef.current) percentRef.current.textContent = `${pct}%`;
      if (t < 1) {
        raf = window.requestAnimationFrame(tick);
      } else {
        if (dialRef.current) dialRef.current.style.strokeDashoffset = "0";
        if (percentRef.current) percentRef.current.textContent = "100%";
        toReveal = window.setTimeout(() => setPhase("reveal"), 150);
      }
    };
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(toReveal);
      document.body.style.overflow = "";
    };
  }, [circumference, alreadyShown]);

  const handleIrisDone = () => {
    setPhase("done");
    document.body.style.overflow = "";
  };

  if (phase === "done") return null;

  const word = "Sociesto".split("");

  return (
    <div className="loader-screen" role="status" aria-label="Loading Sociesto">
      <div className="loader-orb loader-orb--one" aria-hidden="true" />
      <div className="loader-orb loader-orb--two" aria-hidden="true" />

      <div className={`loader-core ${phase === "reveal" ? "loader-core--exit" : ""}`}>
        <div className="loader-rings-wrap">
          <svg className="loader-icon" viewBox="0 0 100 100" aria-hidden="true">
            <path
              className="loader-icon__wave"
              style={{ animationDelay: "0s" }}
              d="M80 42 Q86 50 80 58"
              fill="none"
            />
            <path
              className="loader-icon__wave"
              style={{ animationDelay: "0.35s" }}
              d="M87 33 Q99 50 87 67"
              fill="none"
            />
            <path
              className="loader-icon__wave"
              style={{ animationDelay: "0.7s" }}
              d="M94 24 Q112 50 94 76"
              fill="none"
            />
            <rect className="loader-icon__grip" x="21" y="58" width="7" height="16" rx="2" />
            <path
              className="loader-icon__body"
              d="M28 41 L28 59 L74 76 L74 24 Z"
            />
          </svg>
          <svg className="loader-dial" viewBox="0 0 100 100" aria-hidden="true">
            <circle className="loader-dial__track" cx="50" cy="50" r={radius} />
            <circle
              className="loader-dial__fill"
              ref={dialRef}
              cx="50"
              cy="50"
              r={radius}
              style={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
            />
          </svg>
        </div>

        <div className="loader-word" aria-hidden="true">
          {word.map((ch, i) => (
            <span key={i} style={{ animationDelay: `${0.3 + i * 0.045}s` }}>{ch}</span>
          ))}
        </div>
        <p className="loader-tagline">Build Digital Legacies</p>
        <span className="loader-percent" ref={percentRef} aria-hidden="true">0%</span>
      </div>

      {phase === "reveal" && <div className="loader-iris" onAnimationEnd={handleIrisDone} />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <BackgroundFX />
      <LoaderScreen />
      <ScrollToTop />
      <ScrollReveal />
      <Navbar />
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<PageShell><Home /></PageShell>} />
          <Route path="/about" element={<PageShell><About /></PageShell>} />
          <Route path="/services" element={<PageShell><Services /></PageShell>} />
          <Route path="/services/:slug" element={<PageShell><ServiceDetail /></PageShell>} />
          <Route path="/team" element={<PageShell><Team /></PageShell>} />
          <Route path="/blogs" element={<PageShell><Blogs /></PageShell>} />
          <Route path="/blogs/:slug" element={<PageShell><BlogPost /></PageShell>} />
          <Route path="/careers" element={<PageShell><Careers /></PageShell>} />
          <Route path="/careers/:slug" element={<PageShell><CareerDetail /></PageShell>} />
          <Route path="/contact" element={<PageShell><Contact /></PageShell>} />
          <Route path="/contact/success" element={<PageShell><ContactSuccess /></PageShell>} />
          <Route path="*" element={<PageShell><NotFound /></PageShell>} />
        </Routes>
      </ErrorBoundary>
      <Footer />
    </BrowserRouter>
  );
}
