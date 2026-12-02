# wedding_invite_prototypes

A collection of themed digital wedding invitation prototypes built with Next.js & Tailwind CSS.

## Prototypes

| Folder | Theme | Notes |
| --- | --- | --- |
| `royal-floral-invite/` | Royal Maroon, Emerald & Antique Gold Floral | Wax-seal palace reveal, drifting petals, live countdown, itinerary with `.ics` export, Udaipur venue & gallery, and dynamic RSVP (`/api/rsvp`). |
| `indigo-terracotta-invite/` | Blush Peony, Botanical Sage & Berry Rose Floral Garden | Blooming floral cover, drifting petals, interactive 3-celebration storyboard with attire swatches, live countdown, and confetti RSVP (`/api/rsvp`). |
| `kanjeevaram-kalyanam-invite/` | South Indian Kanjeevaram & Temple Marigold | Cardless flowing editorial bands in haldi gold, kumkum red, banana-leaf emerald, and rani magenta with mango-leaf torans, brass kuthuvilakku lamps, kolam dividers, `.ics` export, and live Ashirwad RSVP (`/api/rsvp`). |
| `shubh-mangal-storybook/` | Illustrated Marathi Storybook & Wax-Seal Envelope | Tactile 3D wax-seal envelope reveal, falling petals, ambient Raag Yaman chimes, 7 custom gouache/watercolor wedding illustrations dissolving seamlessly into warm parchment, parallax ritual bands, `.ics` calendar export, and borderless Ashirwad RSVP (`/api/rsvp`). |

## Running a Prototype Locally

```bash
cd royal-floral-invite
npm install
npm run dev
```

## Deploying on Vercel

When importing this repository on Vercel, set **Root Directory** to the theme folder you want to deploy (e.g. `royal-floral-invite`).
