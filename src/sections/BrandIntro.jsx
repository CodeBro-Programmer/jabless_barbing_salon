import SectionHeading from "../components/SectionHeading";

export default function BrandIntro() {
  return (
    <section className="brand-intro section-pad">
      <div className="container intro-grid">

        <div className="intro-side">
          <span className="gold-rule" />
          <p>THE JABLESS STANDARD</p>
          <span className="intro-index">01 / 04</span>
        </div>

        <div className="intro-content">

          <SectionHeading
            eyebrow="MORE THAN JUST A HAIRCUT"
            title={
              <>
                Where personal style<br />
                meets the art of <em>grooming.</em>
              </>
            }
          />

          <div className="intro-description">
            <p className="body-copy">
              Jabless is a barbing salon built around the belief that
              looking good should never be an afterthought. We believe
              every haircut tells a story, every detail matters, and
              the right grooming experience can make a difference in
              how you look, feel and present yourself.
            </p>

            <p className="body-copy">
              From clean, well-defined haircuts to carefully finished
              styles, our focus is on delivering quality, precision
              and consistency. Whether you're maintaining your signature
              look or trying something different, Jabless provides a
              space where your personal style receives the attention
              it deserves.
            </p>

            <p className="body-copy">
              More than a place to get a haircut, Jabless is about
              creating an experience built on good service, attention
              to detail and the confidence that comes with a fresh look.
            </p>
          </div>

          <div className="intro-location">
            <span className="gold-rule" />
            <p>FIND US ON RUMUPAKANI ROAD, RUMUODARA.</p>
          </div>

        </div>
      </div>
    </section>
  );
}