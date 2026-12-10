# Jabless Barbing Salon website

A responsive React + Vite website starter for Jabless Barbing Salon.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite.

To create a production build:

```bash
npm run build
```

The production files will be in `dist/`. Deploy that folder/project to Vercel.

## Edit business information

Business content is centralized in `src/data/`:

- `salon.js` — business name, location, phone/WhatsApp and domain
- `openingHours.js` — daily opening hours
- `barber.js` — barber biography and portrait
- `services.js` — service names, descriptions and prices
- `gallery.js` — gallery media and categories
- `testimonials.js` — customer reviews
- `socialLinks.js` — social profiles

Do not leave sample service prices, testimonials or biography published as if they were real. Replace the sample entries or remove them.

## Add real media

Put your media in `public/images/` and `public/videos/`. Replace the placeholder paths in the data files.

The hero video path is configured in `src/data/salon.js`. The site includes a poster/fallback background if the video file is not present.

## WhatsApp

Add the salon's full international phone number (digits only, including country code) to `whatsappNumber` in `src/data/salon.js`. Until then, booking buttons intentionally show a message that the number is not configured.

## SEO

Page titles and descriptions are set per route in `src/data/seo.js`. Local business structured data is generated from the salon and opening-hours configuration.

Before launch:
- Buy and connect the final domain.
- Update `siteUrl` in `src/data/salon.js`.
- Add the verified Google Maps pin / coordinates if available.
- Set up Google Business Profile and Search Console.
- Replace placeholder photos, video, services and barber information with real details.
- Add the real WhatsApp number.
- Verify the address spelling and map pin.

SEO metadata and structured data help search engines understand the site, but do not guarantee rankings or Google Maps placement.
