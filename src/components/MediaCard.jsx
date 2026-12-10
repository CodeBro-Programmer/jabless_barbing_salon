import { Play } from "lucide-react";

export default function MediaCard({ item, onClick }) {
  return (
    <button className="media-card" onClick={() => onClick(item)} aria-label={`Open ${item.title}`}>
      <img src={item.poster || item.src} alt={item.alt} loading="lazy" />
      {item.type === "video" && <span className="media-play"><Play fill="currentColor" size={18} /></span>}
      <span className="media-caption"><small>{item.category}</small><strong>{item.title}</strong></span>
    </button>
  );
}
