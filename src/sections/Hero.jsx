import { ArrowDown, ArrowUpRight } from "lucide-react";
import salon from "../data/salon";
import BookingCTA from "../components/BookingCTA";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-media">
        <video autoPlay muted loop playsInline poster={salon.heroPoster} preload="none">
          <source src={salon.heroVideo} type="video/mp4" />
        </video>
      </div>
      <div className="hero-shade" />
      <div className="container hero-content">
        <p className="eyebrow"><span /> RUMUODARA · PORT HARCOURT</p>
        <h1>More Than a Haircut.<br /><em>It's a Statement.</em></h1>
        <p className="hero-copy">Refined grooming for the modern gentleman. Step in for the cut. Leave with the confidence.</p>
        <div className="hero-actions">
          <BookingCTA />
          <a className="button button-outline" href="/about">Explore our story <ArrowUpRight size={16} /></a>
        </div>
        <div className="hero-bottom"><span>JABLESS BARBING SALON</span><span>SCROLL TO DISCOVER <ArrowDown size={14} /></span></div>
      </div>
      <div className="hero-watermark">J</div>
    </section>
  );
}
