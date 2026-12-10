import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import salon from "../data/salon";
import { whatsappLink } from "../utils/whatsapp";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Our Work" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const bookingLink = whatsappLink("Hello Jabless, I'd like to make an enquiry.");

  return (
    <header className="site-header">
      <nav className="navbar container">
        <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label="Jabless home">
          <img src={salon.logo} alt="" />
          <span>JABLESS<small>BARBING SALON</small></span>
        </Link>
        <div className={`nav-links ${open ? "nav-open" : ""}`}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
          <a className="nav-mobile-cta" href={bookingLink || undefined} onClick={(e) => { if (!bookingLink) e.preventDefault(); setOpen(false); }}>
            Book on WhatsApp <ArrowUpRight size={15} />
          </a>
        </div>
        <a className="nav-cta" href={bookingLink || undefined} onClick={(e) => { if (!bookingLink) e.preventDefault(); }}>
          Book Appointment <ArrowUpRight size={15} />
        </a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  );
}

