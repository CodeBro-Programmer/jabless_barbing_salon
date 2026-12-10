import { Helmet } from "react-helmet-async";
import salon from "../data/salon";
import openingHours from "../data/openingHours";
import { businessSchema } from "../data/seo";

export default function SEO({ title, description, path = "" }) {
  const canonical = salon.siteUrl.startsWith("https://YOUR-")
    ? undefined
    : `${salon.siteUrl.replace(/\/$/, "")}${path}`;
  const schema = businessSchema(openingHours);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      {canonical && <link rel="canonical" href={canonical} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={salon.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {canonical && <meta property="og:url" content={canonical} />}
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
