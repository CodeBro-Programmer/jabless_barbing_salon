import SEO from "../components/SEO";
import seo from "../data/seo";
import Hero from "../sections/Hero";
import BrandIntro from "../sections/BrandIntro";
import BarberStory from "../sections/BarberStory";
import Experience from "../sections/Experience";
import ServicesPreview from "../sections/ServicesPreview";
import GalleryPreview from "../sections/GalleryPreview";
import WhyJabless from "../sections/WhyJabless";
import FinalBooking from "../sections/FinalBooking";

export default function Home() {
  return <>
    <SEO {...seo.home} path="/" />
    <Hero />
    <BrandIntro />
    <BarberStory />
    <Experience />
    <ServicesPreview />
    <GalleryPreview />
    <WhyJabless />
    <FinalBooking />
  </>;
}
