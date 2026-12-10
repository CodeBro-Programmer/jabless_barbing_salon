import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import barber from "../data/barber";

export default function BarberStory() {
  return (
    <section className="story-section section-pad">
      <div className="container story-grid">

        <div className="story-image image-frame">
          <img
            src={barber.image}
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

          <h2>{barber.title}</h2>

          <p>{barber.biography}</p>

          {barber.experience && (
            <p>{barber.experience}</p>
          )}

          {barber.philosophy && (
            <blockquote>
              "{barber.philosophy}"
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