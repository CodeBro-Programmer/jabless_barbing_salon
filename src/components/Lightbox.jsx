import { useEffect } from "react";
import { X } from "lucide-react";

export default function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const close = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", close);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", close);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  if (!item) return null;
  return (
    <div className="lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close media"><X /></button>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        {item.type === "video"
          ? <video src={item.src} poster={item.poster} controls autoPlay playsInline />
          : <img src={item.src} alt={item.alt} />}
        <p>{item.title}</p>
      </div>
    </div>
  );
}
