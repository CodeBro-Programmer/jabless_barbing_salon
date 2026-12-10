import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram, MapPin, Clock } from "lucide-react";
import salon from "../data/salon";
import openingHours from "../data/openingHours";
import socialLinks from "../data/socialLinks";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <img src={salon.logo} alt="" />
            <span>JABLESS<small>BARBING SALON</small></span>
          </Link>
          <p>Refined grooming. A sharper you.</p>
        </div>
        <div className="footer-col">
          <span className="eyebrow">EXPLORE</span>
          <Link to="/">Home</Link><Link to="/about">Our Story</Link><Link to="/services">Services</Link><Link to="/gallery">Our Work</Link>
        </div>
        <div className="footer-col">
          <span className="eyebrow">FIND US</span>
          <p><MapPin size={15} /> {salon.streetAddress}, {salon.city}</p>
          <a href={salon.mapUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14} /></a>
          <p><Clock size={15} /> Every day, 7:00 AM – 9:00 PM</p>
        </div>
        <div className="footer-col">
          <span className="eyebrow">FOLLOW</span>
          {socialLinks.instagram && <a href={socialLinks.instagram} target="_blank" rel="noreferrer"><Instagram size={15} /> Instagram</a>}
          {socialLinks.tiktok && <a href={socialLinks.tiktok} target="_blank" rel="noreferrer">TikTok <ArrowUpRight size={14} /></a>}
          {socialLinks.facebook && <a href={socialLinks.facebook} target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={14} /></a>}
          {!socialLinks.instagram && !socialLinks.tiktok && !socialLinks.facebook && <p>Social links coming soon.</p>}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Jabless Barbing Salon. All rights reserved.</span>
        <span>Rumuodara, Port Harcourt, Nigeria</span>
      </div>
    </footer>
  );
}
