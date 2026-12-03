# wedding_invite_prototypes

A collection of themed digital wedding invitation prototypes built with Next.js & Tailwind CSS.

## Prototypes

| Folder | Theme | Notes |
| --- | --- | --- |
| `royal-floral-invite/` | Royal Maroon, Emerald & Antique Gold Floral | Wax-seal palace reveal, drifting petals, live countdown, itinerary with `.ics` export, Udaipur venue & gallery, and dynamic RSVP (`/api/rsvp`). |
| `indigo-terracotta-invite/` | Blush Peony, Botanical Sage & Berry Rose Floral Garden | Blooming floral cover, drifting petals, interactive 3-celebration storyboard with attire swatches, live countdown, and confetti RSVP (`/api/rsvp`). |
| `kanjeevaram-kalyanam-invite/` | South Indian Kanjeevaram & Temple Marigold | Cardless flowing editorial bands in haldi gold, kumkum red, banana-leaf emerald, and rani magenta with mango-leaf torans, brass kuthuvilakku lamps, kolam dividers, `.ics` export, and live Ashirwad RSVP (`/api/rsvp`). |
| `shubh-mangal-storybook/` | Illustrated Marathi Antarpat & Saptapadi Storybook | Marathi crimson-and-gold Antarpat silk curtain reveal, full-width responsive editorial spreads, 7 custom gouache wedding illustrations, vibrant Haldi/Kumkum/Mango-Emerald color shifts, interactive 7-step Saptapadi vows, Raag Yaman chimes, `.ics` export, and borderless Ashirwad RSVP (`/api/rsvp`). |
| `rajwada-mehfil-invite/` | Royal Rajputana Burgundy, Emerald & Antique Gold | 3D Palace Darwaza door reveal, drifting rose petals, Raag Bhupali chimes, full-bleed twilight Jodhpur terrace hero, mashal-flanked emerald countdown, Jharokha story, 4 cardless royal celebration chapters with `.ics` export, Sheesh Mahal courtyard venue, lightbox gallery, and live Royal RSVP (`/api/rsvp`). |

## Running a Prototype Locally

```bash
cd royal-floral-invite
npm install
npm run dev
```

## Deploying on Vercel

When importing this repository on Vercel, set **Root Directory** to the theme folder you want to deploy (e.g. `royal-floral-invite`).
