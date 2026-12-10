import SEO from "../components/SEO";
import seo from "../data/seo";
import barbers from "../data/barber";
import SectionHeading from "../components/SectionHeading";
import { MapPin, Clock, ArrowUpRight } from "lucide-react";
import salon from "../data/salon";
import {useState} from 'react';


const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(`${salon.streetAddress}, ${salon.city}, ${salon.region}, ${salon.country}`)}&output=embed`;
const founderBarber = barbers[0];


export default function About() {
  const [expandedBarber, setExpandedBarber] = useState(null);
  return <>
    <SEO {...seo.about} path="/about" />

    {/* PAGE HERO */}
    <section className="page-hero section-pad">
      <div className="container">
        <p className="eyebrow">THE STORY OF JABLESS</p>
        <h1>More than<br /><em>a haircut.</em></h1>
        <p className="page-lead">
          A place where craftsmanship meets confidence, and every visit
          is an opportunity to experience grooming differently.
        </p>
      </div>
    </section>

    {/* ABOUT THE SHOP */}
    <section className="section-pad about-main">
      <div className="container about-grid">
        <div className="about-photo image-frame">
          <img src={founderBarber.image} alt="Inside Jabless Barbing Salon" />
        </div>

        <div>
          <SectionHeading eyebrow="WHO WE ARE" title="The Jabless Experience" />

          <h3 className="gold-subtitle">
            Where precision meets personality.
          </h3>

          <p className="body-copy">
            Jabless Barbing Salon is more than a place to get a haircut.
            It is a grooming destination built around precision, personal
            expression, and the belief that looking good should feel just
            as good.
          </p>

          <p className="body-copy">
            We believe every haircut tells a story. That's why we pay
            attention to the details, take time to understand individual
            preferences, and approach every service with care and
            professionalism.
          </p>

          <p className="body-copy">
            Whether you're preparing for an important occasion or simply
            maintaining your everyday appearance, our goal is to leave
            you looking sharp, feeling confident, and wanting to come back.
          </p>
        </div>
      </div>
    </section>

    {/* MEET THE FOUNDER */}
    <section className="section-pad about-main">
      <div className="container about-grid">
        <div className="about-photo image-frame">
          <img src={founderBarber.image} alt="Founder of Jabless Barbing Salon" />
        </div>

        <div>
          <SectionHeading
            eyebrow="THE MIND BEHIND JABLESS"
            title="Meet the Founder"
          />

          <h3 className="gold-subtitle">{founderBarber.name}</h3>

          <p className="body-copy">
            Every great brand begins with a vision. Behind Jabless
            Barbing Salon is a founder whose passion for the craft
            and commitment to quality helped bring that vision to life.
          </p>

          <p className="body-copy">{founderBarber.biography}</p>

          <p className="body-copy">{founderBarber.philosophy}</p>

          {founderBarber.experience && (
            <p className="body-copy">{founderBarber.experience}</p>
          )}
        </div>
      </div>
    </section>

    {/* FOUNDER INTERVIEW */}
    {founderBarber.interviewVideo && (
      <section className="section-pad">
        <div className="container">
          <div className="experience-frame">
            <video
              controls
              playsInline
              preload="none"
              poster={founderBarber.image}
            >
              <source src={founderBarber.interviewVideo} type="video/mp4" />
            </video>
          </div>
        </div>
      </section>
    )}


    <section className="barber-team section-pad">

  <div className="container">

    <h2>Meet The Team</h2>

    <div className="barber-team-grid">

      {barbers.slice(1).map((barber) => (

        <div className="barber-card" key={barber.id}>

          <img src={barber.image} alt={barber.name} />

          <div className="barber-card-content">

            <h3>{barber.name}</h3>

            <p>{barber.role}</p>

            <button
              onClick={() =>
                setExpandedBarber(
                  expandedBarber === barber.id ? null : barber.id
                )
              }
            >
              {expandedBarber === barber.id ? "Read Less −" : "Read More +"}
            </button>

            {expandedBarber === barber.id && (
              <div className="barber-details">
                <p>{barber.biography}</p>
                <p>{barber.philosophy}</p>
                <span>{barber.experience}</span>
              </div>
            )}

          </div>

        </div>

      ))}

    </div>

  </div>

</section>

    {/* LOCATION */}
    <section className="section-pad about-location">
      <div className="container">
        <SectionHeading eyebrow="COME THROUGH" title="Find Jabless." />

        <div className="location-layout">
          <div className="location-details">
            <p className="body-copy">
              Visit us for your next cut. We're located at:
            </p>

            <h3>
              {salon.streetAddress}, {salon.city}, {salon.region}, {salon.country}
            </h3>

            <p>
              <MapPin size={17} />
              {salon.streetAddress}, {salon.city}
            </p>

            <p>
              <Clock size={17} />
              Monday – Sunday, 7:00 AM – 9:00 PM
            </p>

            <a
              className="button button-gold"
              href={salon.mapUrl}
              target="_blank"
              rel="noreferrer"
            >
              GET DIRECTIONS <ArrowUpRight size={15} />
            </a>

            <small className="map-note">
              Map shows the address search area. Confirm the exact salon pin
              on Google Maps before publishing.
            </small>
          </div>

          <div className="location-map-wrap">
            <iframe
              title="Map showing Jabless Barbing Salon in Rumuodara, Port Harcourt"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  </>;
}
