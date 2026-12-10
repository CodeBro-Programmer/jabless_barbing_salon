import SectionHeading from "../components/SectionHeading";
import { ArrowUpRight } from "lucide-react";

export default function Experience() {
  return (
    <section className="experience-section section-pad">
      <div className="container">
        <SectionHeading eyebrow="THE JABLESS EXPERIENCE" title={<>Take a moment.<br /><em>Make it yours.</em></>} text="A welcoming space, focused craft and time set aside for you." />
        <div className="experience-frame">
          <video controls playsInline preload="none" poster="/images/salon-interior.jpg">
            <source src="/videos/salon-experience.mp4" type="video/mp4" />
          </video>
          <div className="experience-label"><span>INSIDE JABLESS</span><ArrowUpRight size={17} /></div>
        </div>
      </div>
    </section>
  );
}
