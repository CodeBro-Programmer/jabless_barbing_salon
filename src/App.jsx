import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Preloader from "./components/Preloader";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Lenis drives the page scroll; ScrollTrigger is updated on every Lenis frame.
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, lerp: 0.085 });
    const update = () => ScrollTrigger.update();
    lenis.on("scroll", update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      lenis.off("scroll", update);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Real page and scroll animations. These were missing from the original sections:
  // installing GSAP alone does not animate elements automatically.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ScrollTrigger.refresh();
      return;
    }

    const ctx = gsap.context(() => {
      const reveal = (selector, vars = {}) => {
        gsap.utils.toArray(selector).forEach((element) => {
          gsap.fromTo(element,
            { autoAlpha: 0, y: 48, ...vars.from },
            {
              autoAlpha: 1, y: 0, duration: vars.duration || 0.9,
              ease: "power3.out", clearProps: "transform",
              scrollTrigger: { trigger: element, start: "top 86%", once: true },
              ...vars.to
            }
          );
        });
      };

      // Intro headings and copy reveal in a measured sequence.
      reveal(".section-heading, .intro-side, .story-copy, .page-hero .container, .final-booking-inner", { from: { y: 38 } });
      reveal(".body-copy, .page-lead, .section-intro, .hero-copy", { from: { y: 24 } });
      reveal(".story-image, .about-photo, .experience-frame", { from: { y: 55, scale: 0.96 }, duration: 1.05 });
      reveal(".service-card, .service-row, .media-card, .value-card", { from: { y: 42, rotateX: 5 }, duration: 0.8 });
      reveal(".filter-bar", { from: { y: 18 } });

      // Hero entrance animation (the preloader remains a separate animation).
      const hero = document.querySelector(".hero");
      if (hero) {
        const heroTl = gsap.timeline({ delay: loading ? 0.15 : 0.05 });
        heroTl.fromTo(".hero .eyebrow", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.65, ease: "power2.out" })
          .fromTo(".hero h1", { autoAlpha: 0, y: 55, rotateX: -7, transformOrigin: "50% 100%" }, { autoAlpha: 1, y: 0, rotateX: 0, duration: 1.05, ease: "power3.out" }, "-=0.35")
          .fromTo(".hero-copy", { autoAlpha: 0, y: 25 }, { autoAlpha: 1, y: 0, duration: 0.7 }, "-=0.55")
          .fromTo(".hero-actions .button", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.12 }, "-=0.35")
          .fromTo(".hero-bottom", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7 }, "-=0.2");
        gsap.to(".hero-watermark", { yPercent: 16, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-media video", { scale: 1.12, yPercent: 8, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      }

      // Gentle 3D tilt on cards for pointer devices; touch devices keep a clean static layout.
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        gsap.utils.toArray(".service-card, .media-card, .value-card").forEach((card) => {
          const moveX = gsap.quickTo(card, "rotationY", { duration: 0.35, ease: "power2.out" });
          const moveY = gsap.quickTo(card, "rotationX", { duration: 0.35, ease: "power2.out" });
          const onMove = (event) => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            moveX(x * 7);
            moveY(y * -7);
          };
          const onLeave = () => { moveX(0); moveY(0); };
          card.addEventListener("pointermove", onMove);
          card.addEventListener("pointerleave", onLeave);
          ScrollTrigger.addEventListener("refresh", onLeave);
          card.__jablessCleanup = () => {
            card.removeEventListener("pointermove", onMove);
            card.removeEventListener("pointerleave", onLeave);
            ScrollTrigger.removeEventListener("refresh", onLeave);
            delete card.__jablessCleanup;
          };
        });
      }
    });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      window.clearTimeout(refreshTimer);
      document.querySelectorAll(".service-card, .media-card, .value-card").forEach((card) => card.__jablessCleanup?.());
      ctx.revert();
    };
  }, [location.pathname, loading]);

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="*" element={<div className="not-found section-pad"><p className="eyebrow">404 — PAGE NOT FOUND</p><h1>This page isn't here.</h1><a className="button button-gold" href="/">Back to home</a></div>} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
