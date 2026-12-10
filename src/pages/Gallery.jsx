import { useState } from "react";
import SEO from "../components/SEO";
import seo from "../data/seo";
import gallery from "../data/gallery";
import MediaCard from "../components/MediaCard";
import Lightbox from "../components/Lightbox";

const categories = ["All", ...new Set(gallery.map(item => item.category))];

export default function Gallery() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);
  const filtered = active === "All" ? gallery : gallery.filter(item => item.category === active);
  return <>
    <SEO {...seo.gallery} path="/gallery" />
    <section className="page-hero section-pad"><div className="container"><p className="eyebrow">THE JABLESS PORTFOLIO</p><h1>Our work.<br /><em>Our signature.</em></h1><p className="page-lead">A look at the craft, the details and the experience. Real salon photos and videos will appear here.</p></div></section>
    <section className="section-pad gallery-page"><div className="container"><div className="filter-bar">{categories.map(category => <button key={category} className={active === category ? "filter active" : "filter"} onClick={() => setActive(category)}>{category}</button>)}</div><div className="gallery-grid">{filtered.map(item => <MediaCard key={item.id} item={item} onClick={setSelected} />)}</div></div></section>
    <Lightbox item={selected} onClose={() => setSelected(null)} />
  </>;
}
