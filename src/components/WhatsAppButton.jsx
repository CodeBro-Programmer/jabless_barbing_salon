import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../utils/whatsapp";

export default function WhatsAppButton() {
  const link = whatsappLink("Hello Jabless, I'd like to make an enquiry.");
  return (
    <a className={`whatsapp-float ${!link ? "is-disabled" : ""}`} href={link || undefined}
      target={link ? "_blank" : undefined} rel="noreferrer"
      onClick={(e) => { if (!link) { e.preventDefault(); window.alert("The salon's WhatsApp number will be added soon. Please visit Jabless in Rumuodara."); } }}
      aria-label="Contact Jabless on WhatsApp">
      <MessageCircle size={21} /><span>WhatsApp us</span>
    </a>
  );
}
