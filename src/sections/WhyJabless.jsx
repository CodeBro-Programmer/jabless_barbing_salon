import { Clock3, MapPin, Scissors } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const values = [
  { icon: Scissors, title: "Care in every cut", text: "A considered approach to the details that shape your look." },
  { icon: Clock3, title: "Made to fit your day", text: "Open every day, from 7:00 AM to 9:00 PM." },
  { icon: MapPin, title: "Right here in Rumuodara", text: "Find us on Rumupakani Road, Port Harcourt." }
];

export default function WhyJabless() {
  return (
    <section className="why-section section-pad">
      <div className="container">
        <SectionHeading eyebrow="WHY JABLESS" title={<>A sharper standard.<br /><em>A better experience.</em></>} />
        <div className="values-grid">
          {values.map(({ icon: Icon, title, text }, i) => <article className="value-card" key={title}><span className="value-number">0{i + 1}</span><Icon size={24} strokeWidth={1.4} /><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </div>
    </section>
  );
}
