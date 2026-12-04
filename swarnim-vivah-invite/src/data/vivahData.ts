export interface VivahEvent {
  id: string;
  chapter: string;
  hindiTitle: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  startIso: string;
  endIso: string;
  venueSpot: string;
  description: string;
  ritualNote: string;
  attire: string;
  swatches: { name: string; hex: string }[];
  motif: "haldi" | "mehendi" | "sangeet" | "vivah";
  surfaceClass: string;
  isLightSurface?: boolean;
  image: string;
  imageAlt: string;
}

export interface LoveChapter {
  id: string;
  year: string;
  place: string;
  title: string;
  hindiTag: string;
  story: string;
  image: string;
  imageAlt: string;
}

export interface SacredChakraRitual {
  id: string;
  step: string;
  sanskrit: string;
  title: string;
  shloka: string;
  translation: string;
  meaning: string;
}

export interface GalleryFrame {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
  aspect: "tall" | "wide";
}

export interface VivahBlessing {
  id: string;
  name: string;
  relation: string;
  attending: "yes" | "no";
  guests: number;
  events: string[];
  blessing: string;
  createdAt: string;
}

export const VIVAH_COUPLE = {
  bride: "Vaidehi",
  groom: "Arjun",
  brideHindi: "वैदेही",
  groomHindi: "अर्जुन",
  brideParents: "D/o Smt. Rekha & Shri Rajeshwar Sharma",
  groomParents: "S/o Smt. Sunanda & Shri Harshvardhan Malhotra",
  sanskritBlessing: "ॐ श्री गणेशाय नमः · मङ्गलम् भगवान् विष्णुः",
  datesLabel: "27 – 29 November 2027",
  venueName: "Samode Palace & Baghs",
  venueCity: "Jaipur · Aravalli Hills",
  muhurthamIso: "2027-11-29T18:15:00+05:30",
  tagline:
    "Two ancient rivers finding the same ocean — join our families in three days of haldi sunshine, emerald gardens, soulful music, and sacred Vedic pheras.",
};

export const LOVE_CHAPTERS: LoveChapter[] = [
  {
    id: "chapter-1",
    year: "Monsoon 2023",
    place: "Jaipur Literature Courtyard",
    title: "Shared Chai Beneath the Rain",
    hindiTag: "पहली मुलाकात",
    story:
      "What began as a spirited debate over vintage Rajasthani miniatures turned into three hours of kulhad chai while monsoon clouds rolled across the Aravallis.",
    image: "/images/palace-destination.webp",
    imageAlt: "Golden hour sandstone palace courtyard in the Aravalli hills",
  },
  {
    id: "chapter-2",
    year: "Diwali 2025",
    place: "Ganga Aarti, Rishikesh",
    title: "A Promise Lit by a Thousand Diyas",
    hindiTag: "संकल्प",
    story:
      "As floating earthen lamps drifted down the twilight river, Arjun slipped his grandmother's heirloom kundan ring onto Vaidehi's hand amidst temple bells.",
    image: "/images/hero-royal-mandap.webp",
    imageAlt: "Royal sandstone mandap lit by brass diyas over a lotus pool",
  },
  {
    id: "chapter-3",
    year: "November 2027",
    place: "Samode Palace, Jaipur",
    title: "Seven Steps Around the Sacred Fire",
    hindiTag: "शुभ विवाह",
    story:
      "Surrounded by marigold-draped arches and the blessings of both lineages, we step onto the mandap to begin our forever as one.",
    image: "/images/couple-varmala.webp",
    imageAlt: "Indian Hindu bride and groom exchanging rose and jasmine varmala",
  },
];

export const VIVAH_EVENTS: VivahEvent[] = [
  {
    id: "haldi-phoolon-holi",
    chapter: "Chapter I · Morning Sunshine",
    hindiTitle: "हल्दी एवं फूलों की होली",
    title: "Haldi & Phoolon Ki Holi",
    dateLabel: "Saturday, 27 Nov 2027",
    timeLabel: "10:30 AM – 1:30 PM",
    startIso: "20271127T103000",
    endIso: "20271127T133000",
    venueSpot: "Surya Kund Courtyard",
    description:
      "Turmeric blessings mixed with rosewater, brass urlis brimming with fresh genda petals, folk manganiyar melodies, and a joyful floral shower beneath saffron canopies.",
    ritualNote: "Auspicious mango-leaf & turmeric blessing followed by festive thandai.",
    attire: "Sunlit Marigold, Turmeric Yellow & Ivory Chikankari",
    swatches: [
      { name: "Haldi Gold", hex: "#FDE047" },
      { name: "Marigold", hex: "#EA580C" },
      { name: "Ivory", hex: "#FFF9EF" },
    ],
    motif: "haldi",
    surfaceClass: "surface-haldi-saffron",
    isLightSurface: true,
    image: "/images/haldi-courtyard.webp",
    imageAlt: "Sandstone courtyard decorated with brass urlis and marigold petals for Haldi",
  },
  {
    id: "mehendi-chooda",
    chapter: "Chapter II · Afternoon Garden",
    hindiTitle: "मेहँदी और चूड़ा रस्म",
    title: "Mehendi & Chooda Bagh",
    dateLabel: "Saturday, 27 Nov 2027",
    timeLabel: "4:00 PM – 7:00 PM",
    startIso: "20271127T160000",
    endIso: "20271127T190000",
    venueSpot: "Charbagh Emerald Lawns",
    description:
      "Intricate bridal Sojat henna spun with hidden initials, lac bangles gifted by the maternal uncles, mogra garlands, and live santoor beneath palm-shaded pavilions.",
    ritualNote: "Bangle bar, artisan ittar counter & Rajasthani chaat bazaar.",
    attire: "Peacock Emerald, Mint Silk & Antique Polki",
    swatches: [
      { name: "Emerald", hex: "#10B981" },
      { name: "Mogra", hex: "#FDF6E7" },
      { name: "Gold", hex: "#E0B341" },
    ],
    motif: "mehendi",
    surfaceClass: "surface-peacock-emerald",
    image: "/images/mehendi-emerald.webp",
    imageAlt: "Bridal henna hands with marigold flowers and bangles in emerald garden",
  },
  {
    id: "sangeet-mehfil",
    chapter: "Chapter III · Starlit Revelry",
    hindiTitle: "संगीत और राजवाड़ा महफ़िल",
    title: "Sangeet & Dholki Mehfil",
    dateLabel: "Sunday, 28 Nov 2027",
    timeLabel: "7:30 PM – Late",
    startIso: "20271128T193000",
    endIso: "20271128T235900",
    venueSpot: "Sheesh Mahal Mirror Courtyard",
    description:
      "Family choreography, dholki folk songs, Sufi qawwali under a canopy of fairy lights, and a royal Rajasthani banquet beside candlelit scalloped arches.",
    ritualNote: "Royal welcome toast at 7:30 PM · Family performances begin 8:30 PM.",
    attire: "Rani Pink, Wine Silk & Mirror-Work Zardozi",
    swatches: [
      { name: "Rani Pink", hex: "#EC4899" },
      { name: "Gold Zari", hex: "#F7DC84" },
      { name: "Ruby", hex: "#9F1239" },
    ],
    motif: "sangeet",
    surfaceClass: "surface-rani-mehfil",
    image: "/images/sangeet-mehfil.webp",
    imageAlt: "Rajputana palace courtyard lit in rani pink and gold fairy lights for Sangeet",
  },
  {
    id: "shubh-vivah-pheras",
    chapter: "Chapter IV · The Sacred Union",
    hindiTitle: "बारात, वरमाला एवं सप्तपदी",
    title: "Baraat, Varmala & Pheras",
    dateLabel: "Monday, 29 Nov 2027",
    timeLabel: "4:30 PM Baraat · 6:15 PM Muhurat",
    startIso: "20271129T163000",
    endIso: "20271129T230000",
    venueSpot: "Lotus Kund Royal Mandap",
    description:
      "The groom's royal procession arrives with dhol, vintage brass band & shehnai; followed by rose-petal Varmala over the lotus pool, Kanyadaan, and Vedic Pheras at dusk.",
    ritualNote: "Followed immediately by Priti-Bhoj Royal Wedding Feast.",
    attire: "Sindoor Crimson, Banarasi Gold & Heritage Sherwani",
    swatches: [
      { name: "Sindoor", hex: "#B1122E" },
      { name: "Zari Gold", hex: "#E0B341" },
      { name: "Ivory", hex: "#FFF9EF" },
    ],
    motif: "vivah",
    surfaceClass: "surface-sindoor-mandap",
    image: "/images/couple-varmala.webp",
    imageAlt: "Royal Hindu bride and groom in crimson Banarasi lehenga and ivory sherwani",
  },
];

export const PANCH_MANGAL_RITUALS: SacredChakraRitual[] = [
  {
    id: "ganesh",
    step: "01",
    sanskrit: "गणेश स्थापना",
    title: "Ganesh Sthapana",
    shloka: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
    translation:
      "O Lord Ganesha of curved trunk and brilliance of a million suns, bless our union free of every obstacle.",
    meaning:
      "Before a single garland is woven, both families invoke Vignaharta Ganesha with kumkum, akshat rice, and sacred kalash water.",
  },
  {
    id: "varmala",
    step: "02",
    sanskrit: "वरमाला · जयमाला",
    title: "Varmala Exchange",
    shloka: "समानो मन्त्रः समितिः समानी समानं मनः सह चित्तमेषाम्।",
    translation:
      "May our prayers be one, our assembly harmonious, and our hearts united in shared purpose.",
    meaning:
      "Beneath cascading rose petals, Vaidehi and Arjun garland each other in fresh mogra and crimson roses—accepting each other freely in joy.",
  },
  {
    id: "kanyadaan",
    step: "03",
    sanskrit: "कन्यादान एवं हस्तमिलाप",
    title: "Kanyadaan & Hastamilap",
    shloka: "धर्मे च अर्थे च कामे च नातिचरितव्या त्वयेयम्।",
    translation:
      "In duty, prosperity, and love, walk beside one another with unwavering honour and devotion.",
    meaning:
      "Vaidehi's parents place her mehendi-adorned hand into Arjun's over sacred betel leaves and silver coins, uniting two ancestral homes.",
  },
  {
    id: "pheras",
    step: "04",
    sanskrit: "मंगल फेरे · सप्तपदी",
    title: "Mangal Pheras & Saptapadi",
    shloka: "सखा सप्तपदा भव। सखायौ सप्तापदा बभूव।",
    translation:
      "With these seven sacred steps together around the fire, we become lifelong friends and companions.",
    meaning:
      "Tied by the golden Gathbandhan knot, the couple circles Agni Dev—promising nourishment, strength, harmony, wisdom, family, and eternal friendship.",
  },
  {
    id: "sindoor",
    step: "05",
    sanskrit: "सिन्दूर दान एवं आशीर्वाद",
    title: "Sindoor Daan & Ashirwad",
    shloka: "माङ्गल्यं तन्तुनानेन मम जीवनहेतुना।",
    translation:
      "This sacred thread and vermilion mark the luminous beginning of our shared life together.",
    meaning:
      "With the tying of the Mangalsutra and touch of vermilion, elders shower flowers and akshat blessings upon the newlyweds.",
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: "gal-1",
    src: "/images/hero-royal-mandap.webp",
    alt: "Twilight marigold mandap over the lotus reflection pool",
    caption: "The Lotus Kund Mandap at Dusk",
    tag: "Sacred Architecture",
    aspect: "wide",
  },
  {
    id: "gal-2",
    src: "/images/couple-varmala.webp",
    alt: "Vaidehi & Arjun exchanging rose and jasmine garlands",
    caption: "Varmala Under a Shower of Petals",
    tag: "Royal Couture",
    aspect: "tall",
  },
  {
    id: "gal-3",
    src: "/images/haldi-courtyard.webp",
    alt: "Turmeric yellow sandstone courtyard with brass urlis",
    caption: "Surya Kund Haldi Morning",
    tag: "Morning Sunshine",
    aspect: "wide",
  },
  {
    id: "gal-4",
    src: "/images/mehendi-emerald.webp",
    alt: "Bridal mehendi hands holding marigold blooms",
    caption: "Mogra & Mehendi Bagh",
    tag: "Emerald Garden",
    aspect: "tall",
  },
  {
    id: "gal-5",
    src: "/images/sangeet-mehfil.webp",
    alt: "Rani-pink lit Sangeet courtyard with chandeliers",
    caption: "Sheesh Mahal Sangeet Night",
    tag: "Starlit Mehfil",
    aspect: "wide",
  },
  {
    id: "gal-6",
    src: "/images/palace-destination.webp",
    alt: "Samode Palace sandstone domes against the Aravalli hills",
    caption: "Samode Palace, Aravalli Hills",
    tag: "Destination",
    aspect: "wide",
  },
];

export const INITIAL_BLESSINGS: VivahBlessing[] = [
  {
    id: "blessing-1",
    name: "Mahesh & Kavita Joshi",
    relation: "Mama & Mami · Pune",
    attending: "yes",
    guests: 4,
    events: ["Haldi & Phoolon Ki Holi", "Sangeet & Dholki Mehfil", "Baraat, Varmala & Pheras"],
    blessing:
      "Counting the days to dance in the Baraat and bless our dearest Vaidehi and Arjun under the Jaipur stars!",
    createdAt: "02 Dec 2026",
  },
  {
    id: "blessing-2",
    name: "Dr. Siddharth & Naina Kapoor",
    relation: "Groom's Family · New Delhi",
    attending: "yes",
    guests: 2,
    events: ["Mehendi & Chooda Bagh", "Sangeet & Dholki Mehfil", "Baraat, Varmala & Pheras"],
    blessing:
      "May Lord Ganesha shower endless joy, laughter, and lifelong harmony upon both families.",
    createdAt: "03 Dec 2026",
  },
  {
    id: "blessing-3",
    name: "Rohan & Rhea Deshmukh",
    relation: "College Friends · Bengaluru",
    attending: "yes",
    guests: 2,
    events: ["Haldi & Phoolon Ki Holi", "Sangeet & Dholki Mehfil", "Baraat, Varmala & Pheras"],
    blessing:
      "From monsoon chai debates to the royal mandap—cannot wait to celebrate with you both!",
    createdAt: "04 Dec 2026",
  },
];
