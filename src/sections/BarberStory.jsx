import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import barbers from "../data/barber";

export default function BarberStory() {
  return (
    <section className="story-section section-pad">
      <div className="container story-grid">

        <div className="story-image image-frame">
          <img
            src={barbers[0].image}
            alt="The barber behind Jabless Barbing Salon"
            loading="lazy"
          />

          <span className="image-stamp">
            THE CRAFT<br />
            THE PERSON<br />
            THE VISION
          </span>
        </div>

        <div className="story-copy">

          <p className="eyebrow">
            THE PERSON BEHIND THE CRAFT
          </p>

          <h2>{barbers[0].title}</h2>

          <p>{barbers[0].biography}</p>

          {barbers[0].experience && (
            <p>{barbers[0].experience}</p>
          )}

          {barbers[0].philosophy && (
            <blockquote>
              "{barbers[0].philosophy}"
            </blockquote>
          )}

          <Link className="text-link" to="/about">
            Discover the story
            <ArrowUpRight size={16} />
          </Link>

        </div>
      </div>
    </section>
  );
}