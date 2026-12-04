# wedding_invite_prototypes

A collection of themed digital wedding invitation prototypes built with Next.js & Tailwind CSS.

## Prototypes

| Folder | Theme | Notes |
| --- | --- | --- |
| `royal-floral-invite/` | Royal Maroon, Emerald & Antique Gold Floral | Wax-seal palace reveal, drifting petals, live countdown, itinerary with `.ics` export, Udaipur venue & gallery, and dynamic RSVP (`/api/rsvp`). |
| `indigo-terracotta-invite/` | Blush Peony, Botanical Sage & Berry Rose Floral Garden | Blooming floral cover, drifting petals, interactive 3-celebration storyboard with attire swatches, live countdown, and confetti RSVP (`/api/rsvp`). |
| `kanjeevaram-kalyanam-invite/` | South Indian Kanjeevaram & Temple Marigold | Cardless flowing editorial bands in haldi gold, kumkum red, banana-leaf emerald, and rani magenta with mango-leaf torans, brass kuthuvilakku lamps, kolam dividers, `.ics` export, and live Ashirwad RSVP (`/api/rsvp`). |
| `shubh-mangal-storybook/` | Illustrated Marathi Antarpat & Saptapadi Storybook | Marathi crimson-and-gold Antarpat silk curtain reveal, full-width responsive editorial spreads, 7 custom gouache wedding illustrations, vibrant Haldi/Kumkum/Mango-Emerald color shifts, interactive 7-step Saptapadi vows, Raag Yaman chimes, `.ics` export, and borderless Ashirwad RSVP (`/api/rsvp`). |
| `rajwada-mehfil-invite/` | Royal Imperial Aubergine, Peacock Slate & Champagne Gold | 3D Palace Darwaza door reveal, Mughal Jaali & Chanderi Zardozi patterns, `.webp` couture photography, drifting gold/garnet petals, Raag Bhupali chimes, mashal-flanked countdown, 4 cardless celebration chapters with `.ics` export, Sheesh Mahal courtyard, lightbox gallery, and live Royal RSVP (`/api/rsvp`). |
| `swarnim-vivah-invite/` | Vibrant Swarnim Royal Hindu Vivah (Samode Palace, Jaipur) | Marigold & Mango-Leaf Toran veil with Brass Ghanti chime opener, big bold `Playfair Display` + `Rozha One` typography, cardless full-width Haldi/Emerald/Rani-Pink/Sindoor editorial flow, interactive 5-petal Panch-Mangal Ritual Chakra, Akhand Jyoti diya lighting, `.webp` photography, and Heirloom Royal RSVP Card (`/api/rsvp`). |
| `kashi-patrika-invite/` | Kashi Ghat & Banarasi Kimkhab Heritage (BrijRama Palace, Varanasi) | Interactive Ganga Deepam river-lamp opener, asymmetric `Bodoni Moda` + `Instrument Serif` + `Eczar` editorial layout, right-edge Ghat Steps chapter rail, Raag Yaman Bansuri audio synthesis, 4-chapter Silk Loom story tapestry, 3-day Hindu Panchang calendar & full-width tonal ceremony spreads with `.ics` export, interactive 7-petal Vedic Agni Mandala, Bajra boat travel atlas, architectural gallery lightbox, and live Ashirwad RSVP Patrika Card (`/api/rsvp`). |

## Running a Prototype Locally

```bash
cd royal-floral-invite
npm install
npm run dev
```

## Deploying on Vercel

When importing this repository on Vercel, set **Root Directory** to the theme folder you want to deploy (e.g. `royal-floral-invite`).
