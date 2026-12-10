import salon from "./salon";

const locationPhrase = "Rumuodara, Port Harcourt";
const seo = {
  home: {
    title: "Jabless Barbing Salon | Barbershop in Rumuodara, Port Harcourt",
    description: "Looking for a barbing salon in Rumuodara, Port Harcourt? Discover Jabless Barbing Salon for professional barbing and grooming services."
  },
  about: {
    title: "About Jabless Barbing Salon | Rumuodara, Port Harcourt",
    description: "Discover the story, barber and grooming philosophy behind Jabless Barbing Salon in Rumuodara, Port Harcourt."
  },
  services: {
    title: "Barbing Services in Rumuodara, Port Harcourt | Jabless",
    description: "Explore barbing and grooming services at Jabless Barbing Salon on Rumupakani Road, Rumuodara, Port Harcourt."
  },
  gallery: {
    title: "Haircut Gallery | Jabless Barbing Salon, Port Harcourt",
    description: "Explore haircut styles and barbering work from Jabless Barbing Salon in Rumuodara, Port Harcourt."
  }
};

export function businessSchema(openingHours) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    name: salon.name,
    description: salon.description,
    url: salon.siteUrl.startsWith("https://YOUR-") ? undefined : salon.siteUrl,
    image: salon.heroPoster,
    telephone: salon.phone || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: salon.streetAddress,
      addressLocality: salon.city,
      addressRegion: salon.region,
      addressCountry: salon.countryCode
    },
    openingHoursSpecification: openingHours.map((item) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${item.day}`,
      opens: item.opens,
      closes: item.closes
    }))
  };

  if (salon.latitude !== null && salon.longitude !== null) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: salon.latitude,
      longitude: salon.longitude
    };
  }

  return Object.fromEntries(Object.entries(schema).filter(([, value]) => value !== undefined));
}

export default seo;
