# Harish Hospital

A responsive React + Vite website with Tailwind CSS and Lucide React icons.

## Run locally

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

Deploy the generated `dist` directory to any static hosting provider. No backend, database, accounts, or environment variables are required.

## Update content

- `src/data.js`: hospital description, phone, address, the two doctor profiles, services, and the shared WhatsApp appointment link.
- Doctor photos: place approved images in `public/images` and set each doctor's `image` to `/images/your-photo.jpg`.
- Map: the embedded map and Google Maps link use the corrected GPS coordinates in `hospitalCoordinates`. Update that value in `src/data.js` to change both links. The earlier street address and Plus Code have been removed; the display address uses the originally supplied town and district.
- `public/images/reception.png`: the hospital reception image supplied by the owner, used in the hero section. The About section still uses an illustrative stock healthcare photo; replace it with approved photography when available.
- `index.html`: page title and SEO metadata. Add the final production URL as a canonical URL and configure social preview metadata once the domain is known.

All appointment controls use the same supplied WhatsApp URL and open it directly in the current tab. WhatsApp handles mobile app or desktop web routing. Requests are confirmed by the hospital through WhatsApp; the website does not store appointments.

Before launch, confirm the introductory copy, doctor details, services, exact address/map, and approved photography. Unknown medical information is intentionally shown as editable placeholders.

Accessibility includes semantic landmarks, heading hierarchy, a skip link, keyboard focus indicators, an accessible mobile menu, descriptive image text, and reduced-motion support.
