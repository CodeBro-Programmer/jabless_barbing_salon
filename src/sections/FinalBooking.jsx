import { MapPin } from "lucide-react";
import BookingCTA from "../components/BookingCTA";
import salon from "../data/salon";

export default function FinalBooking() {
  return (
    <section className="final-booking section-pad">
      <div className="container final-booking-inner">
        <p className="eyebrow">YOUR NEXT LOOK STARTS HERE</p>
        <h2>Make time for<br /><em>yourself.</em></h2>
        <p>Visit Jabless Barbing Salon in Rumuodara, Port Harcourt.</p>
        <BookingCTA />
        <a className="location-link" href={salon.mapUrl} target="_blank" rel="noreferrer"><MapPin size={15} /> Get directions</a>
      </div>
    </section>
  );
}
