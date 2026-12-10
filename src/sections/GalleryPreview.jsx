import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gallery from "../data/gallery";
import MediaCard from "../components/MediaCard";
import Lightbox from "../components/Lightbox";
import SectionHeading from "../components/SectionHeading";

export default function GalleryPreview() {
  const [selected, setSelected] = useState(null);
  return (
    <section className="gallery-section section-pad">
      <div className="container">
        <div className="split-heading">
          <SectionHeading eyebrow="OUR WORK" title={<>Good work speaks<br /><em>for itself.</em></>} />
          <Link className="text-link" to="/gallery">Explore the gallery <ArrowUpRight size={16} /></Link>
        </div>
        <div className="gallery-grid preview-grid">
          {gallery.slice(0, 3).map(item => <MediaCard key={item.id} item={item} onClick={setSelected} />)}
        </div>
      </div>
      <Lightbox item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
