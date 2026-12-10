import { ArrowUpRight } from "lucide-react";
import { whatsappLink } from "../utils/whatsapp";

export default function BookingCTA({ label = "Book on WhatsApp", message = "Hello Jabless, I'd like to make an enquiry.", className = "button button-gold" }) {
  const link = whatsappLink(message);
  return (
    <a className={className} href={link || undefined} target={link ? "_blank" : undefined} rel="noreferrer"
      onClick={(e) => { if (!link) { e.preventDefault(); window.alert("The WhatsApp number will be added here once the salon provides it."); } }}>
      {label} <ArrowUpRight size={16} />
    </a>
  );
}
