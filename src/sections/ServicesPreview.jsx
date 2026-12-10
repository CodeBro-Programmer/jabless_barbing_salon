import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import services from "../data/services";
import SectionHeading from "../components/SectionHeading";
import BookingCTA from "../components/BookingCTA";

export default function ServicesPreview() {
  return (
    <section className="services-section section-pad">
      <div className="container">
        <div className="split-heading">
          <SectionHeading eyebrow="THE MENU" title={<>The details make<br /><em>the difference.</em></>} text="Explore the grooming services available at Jabless." />
          <Link className="text-link" to="/services">View all services <ArrowUpRight size={16} /></Link>
        </div>
        <div className="service-grid">
          {services.filter(s => s.available).slice(0, 3).map((service, i) => (
            <article className="service-card" key={service.id}>
              <div className="service-image"><img src={service.image} alt={service.name} loading="lazy" /><span>0{i + 1}</span></div>
              <div className="service-info"><h3>{service.name}</h3><p>{service.description}</p><span className="service-price">{service.price ? `₦${service.price.toLocaleString("en-NG")}` : "Ask for price"}</span></div>
            </article>
          ))}
        </div>
        <div className="center-cta"><BookingCTA label="Enquire about a service" /></div>
      </div>
    </section>
  );
}
