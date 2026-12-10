import salon from "../data/salon";

export function whatsappLink(message = "Hello Jabless, I'd like to make an enquiry.") {
  const number = (salon.whatsappNumber || "").replace(/\D/g, "");
  if (!number) return "";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
