import SEO from "../components/SEO";
import seo from "../data/seo";
import services from "../data/services";
import BookingCTA from "../components/BookingCTA";
import SectionHeading from "../components/SectionHeading";

export default function Services() {
  return (
    <>
      <SEO {...seo.services} path="/services" />
      <section className="page-hero section-pad">
        <div className="container">
          <p className="eyebrow">THE JABLESS MENU</p>
          <h1>
            Good grooming.
            <br />
            <em>Done properly.</em>
          </h1>
          <p className="page-lead">
            Explore our barbing and grooming services. Contact the salon for
            current prices and availability.
          </p>
        </div>
      </section>
      <section className="section-pad services-page">
        <div className="container">
          <SectionHeading eyebrow="SERVICES" title="Find your finish." />
          <div className="service-list">
            {services
              .filter((s) => s.available)
              .map((service, i) => (
                <article className="service-row" key={service.id}>
                  <div className="service-row-image">
                    <img
                      src={service.image}
                      alt={service.name}
                      loading="lazy"
                    />
                  </div>
                  <div className="service-row-copy">
                    <span className="eyebrow">SERVICE 0{i + 1}</span>
                    <h2>{service.name}</h2>
                    <p>{service.description}</p>
                  </div>
                  <div className="service-row-price">
                    {service.price
                      ? `₦${service.price.toLocaleString("en-NG")}`
                      : "Ask for price"}
                  </div>
                </article>
              ))}
          </div>
          <div className="center-cta">
            <BookingCTA label="Ask about our services" />
          </div>
        </div>
      </section>
    </>
  );
}
