import { useEffect } from "react";
import { gsap } from "gsap";
import salon from "../data/salon";

export default function Preloader({ onComplete }) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete });
      tl.fromTo(".loader-mark", { opacity: 0, scale: 0.8, rotate: -8 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.55, ease: "power3.out" })
        .fromTo(".loader-line", { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power2.inOut" }, "-=0.15")
        .to(".preloader", { opacity: 0, duration: 0.45, delay: 0.12, ease: "power2.out" });
    });
    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div className="preloader">
      <div className="loader-mark"><img src={salon.logo} alt="" /><span>J</span></div>
      <p>JABLESS <i>BARBING SALON</i></p>
      <div className="loader-track"><span className="loader-line" /></div>
    </div>
  );
}
