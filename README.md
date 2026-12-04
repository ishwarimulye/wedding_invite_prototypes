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
| `kashi-patrika-invite/` | Royal Palace Storybook Heritage (BrijRama Palace, Varanasi) | Midnight Sapphire, Royal Burgundy, Emerald Velvet, Warm Ivory & Champagne palette; `Cinzel` + `Cormorant Garamond` + `Manrope` + `Noto Serif Devanagari` typography; romantic storybook chapter progression with 9 cohesive hand-painted gouache architectural & floral `.webp` illustrations (no people photos), velvet gate prologue, interactive 3-day royal calendar ledger with `.ics` export, 7-step Vedic ritual chronicle, full-width palace elevation, painted folio lightbox, and live RSVP card (`/api/rsvp`). |
| `mogra-chandani-invite/` | Romantic Twilight Emerald, Plum & Warm Parchment Heritage Storybook (Pune) | Deep Twilight Emerald, Midnight Plum, Warm Ivory Parchment, Antique Gold & Dusty Rose palette; `Cormorant Garamond` + `Manrope` + `Noto Serif Devanagari` typography; wax-seal envelope gate, mirrored mogra jasmine vines, carved Peshwa peacock arch couple illustration, live countdown, alternating parchment & twilight chapters with `.ics` export, visual storybook lightbox, synthesized Raag Yaman chime, and live RSVP keepsake wall (`/api/rsvp`). |
| `surya-rangmahal-invite/` | Vibrant Sunset Coral, Peacock Teal, Rani Magenta & Saffron Udaipur Storybook | Vibrant Udaipur sunset coral (`#E04826`), peacock teal (`#0B6E6E`), rani magenta (`#C2185B`), marigold saffron (`#EE9B00`) & sunlit sandstone ivory (`#FFF7EC`); `Playfair Display` + `Plus Jakarta Sans` + `Noto Serif Devanagari` typography; realistic watercolour couple character illustrations, ceremonial elephant gate, 4 painted event chapters with `.ics` export, lakeside palace showcase, lightbox gallery, Raag Bhupali chime, and live RSVP wall (`/api/rsvp`). |
| `aayeji-royal-darbar/` | Royal Udaipur Palace Velvet, Ivory Parchment & Twilight Heritage (`Aayeji`) | Deep crimson velvet (`#5B0E1A`), warm ivory parchment (`#F8EFE2`), antique gold (`#C99A49`), peacock emerald (`#12362F`) & twilight lake sapphire (`#142A3A`); `Cinzel Decorative` + `Playfair Display` + `Cormorant Garamond` + `Plus Jakarta Sans` typography; split velvet curtain reveal, asymmetric jharokha hero, feathered couple portrait spread, 3-chapter editorial story with live countdown, 4 atmospheric ceremony environments with `.ics` export, watercolor Lake Pichola palace precinct guide, asymmetric masonry lightbox gallery, Raag Yaman tanpura drone, and Royal Patrika RSVP (`/api/rsvp`). |

## Running a Prototype Locally

```bash
cd royal-floral-invite
npm install
npm run dev
```

## Deploying on Vercel

When importing this repository on Vercel, set **Root Directory** to the theme folder you want to deploy (e.g. `royal-floral-invite`).
