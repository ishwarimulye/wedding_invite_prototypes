export interface StoryChapter {
  id: string;
  num: string;
  sanskritTag: string;
  title: string;
  place: string;
  season: string;
  quote: string;
  narrative: string;
  image: string;
}

export interface CeremonyEvent {
  id: string;
  number: string;
  dayKey: "day-1" | "day-2" | "day-3";
  dayLabel: string;
  tithi: string;
  sanskritName: string;
  title: string;
  dateDisplay: string;
  timeRange: string;
  venueArea: string;
  attire: string;
  swatches: { name: string; hex: string }[];
  description: string;
  ritualHighlight: string;
  image: string;
  startIso: string;
  endIso: string;
}

export interface VedicRitualStep {
  step: number;
  sanskrit: string;
  title: string;
  mantra: string;
  translation: string;
  meaning: string;
}

export interface GalleryFrame {
  id: string;
  title: string;
  caption: string;
  location: string;
  image: string;
}

export interface KashiBlessing {
  id: string;
  name: string;
  side: "Bride · Upadhyay" | "Groom · Mishra" | "Friends & Guests";
  attending: "yes" | "no";
  guests: number;
  ceremonies: string[];
  blessing: string;
  createdAt: string;
}

export const COUPLE_DETAILS = {
  bride: "Nandini",
  brideFull: "Nandini Upadhyay",
  brideParents: "Daughter of Smt. Vasundhara & Pt. Raghavendra Upadhyay",
  brideNote:
    "Raised amidst Benares classical music mornings and heritage architecture in Kabir Chaura, Nandini restores historic sandstone stepwells across India.",
  groom: "Agastya",
  groomFull: "Agastya Mishra",
  groomParents: "Son of Smt. Sunita & Shri Suryaprakash Mishra",
  groomNote:
    "Born in Lucknow and drawn to the timeless riverfront acoustics of Varanasi, Agastya designs symphony halls and classical performance spaces.",
  datesDisplay: "21 – 23 February 2027",
  muhurthamDisplay: "Tuesday, 23 February 2027 · Godhuli Bela · 6:18 PM",
  muhurthamIso: "2027-02-23T18:18:00+05:30",
  venueName: "BrijRama Palace & Darbhanga Ghat",
  venueCity: "Varanasi, Uttar Pradesh",
  nakshatra: "Rohini × Mrigashira · Magha Shukla Chaturthi",
  sanskritBlessing: "मंगलम् भगवान विष्णुः · मंगलम् पुण्डरीकाक्षः",
};

export const CHAPTER_RAIL = [
  { id: "hero", num: "01", label: "Invitation" },
  { id: "couple", num: "02", label: "The Couple" },
  { id: "story", num: "03", label: "Chronicle" },
  { id: "panchang", num: "04", label: "Royal Calendar" },
  { id: "rituals", num: "05", label: "Sacred Vows" },
  { id: "venue", num: "06", label: "The Palace" },
  { id: "gallery", num: "07", label: "Lookbook" },
  { id: "rsvp", num: "08", label: "RSVP" },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "assi-monsoon",
    num: "01",
    sanskritTag: "प्रथम मिलन",
    title: "Monsoon Dawn at Assi Ghat",
    place: "Assi Ghat Steps · Varanasi",
    season: "Shravan, 2023",
    quote: "Two earthen kulhads, one shared veranda, and the river awakening in gold.",
    narrative:
      "Nandini was sketching the weathered Chunar sandstone steps after an early rain while Agastya waited for a morning bajra boat carrying acoustic instruments. A sudden downpour drew them beneath the same carved portico—where spiced cardamom chai stretched ten minutes into three unhurried hours.",
    image: "/images/hero-kashi-ghat.webp",
  },
  {
    id: "banaras-letters",
    num: "02",
    sanskritTag: "पत्र संवाद",
    title: "Handloom Swatches & Blueprints",
    place: "Madanpura & Lucknow",
    season: "Sharad, 2024",
    quote: "Pressed jasmine tucked between architectural elevations and midnight ragas.",
    narrative:
      "Across cities and seasons of restoration projects, they sent handwritten notes—silk zari cuttings beside acoustic sketches, and playlists of Raag Yaman to keep each other company after dusk.",
    image: "/images/couple-hands-zardozi.webp",
  },
  {
    id: "ganga-proposal",
    num: "03",
    sanskritTag: "संकल्प",
    title: "Lanterns Across Dashashwamedh",
    place: "Darbhanga Ghat Pier",
    season: "Kartik Purnima, 2025",
    quote: "Under a thousand drifting deepams, he asked for seven lifetimes.",
    narrative:
      "As earthen lamps turned the Ganga into a mirror of stars on Kartik Purnima, Agastya placed an heirloom Kashi gold ring in her palm—anchoring their future to the palace steps where their story first began.",
    image: "/images/ganga-diyas-twilight.webp",
  },
  {
    id: "sacred-union",
    num: "04",
    sanskritTag: "शुभ विवाह",
    title: "The Royal Union at BrijRama",
    place: "BrijRama Palace, Varanasi",
    season: "February, 2027",
    quote: "Two heritage families uniting beneath marble arches and temple bells.",
    narrative:
      "Now we welcome our dearest friends and elders to the 1812 palace terraces above the Ganga for three days of royal hospitality, classical music, and Vedic marriage vows.",
    image: "/images/ritual-mauli-hands.webp",
  },
];

export const CEREMONIES: CeremonyEvent[] = [
  {
    id: "haldi-ubtan",
    number: "01",
    dayKey: "day-1",
    dayLabel: "Sunday, 21 February",
    tithi: "Shukla Dwitiya · Morning",
    sanskritName: "हरिद्रा लेपन एवं पुष्प होली",
    title: "Kadamba Haldi & Floral Courtyard",
    dateDisplay: "21 Feb 2027",
    timeRange: "10:15 AM – 1:45 PM",
    venueArea: "Sunlit Chunar Courtyard · BrijRama Palace",
    attire: "Ivory Chanderi, Marigold Gold & Raw Silk",
    swatches: [
      { name: "Turmeric Gold", hex: "#D69A32" },
      { name: "Ivory Silk", hex: "#F6F0E4" },
      { name: "Saffron", hex: "#C86420" },
    ],
    description:
      "A sunlit morning of sandalwood ubtan, mango-leaf blessings, and cascades of fresh marigold and rose petals set to live folk shehnai.",
    ritualHighlight: "Saffron thandai, marigold showers & royal Banarasi brunch",
    image: "/images/ceremony-haldi.webp",
    startIso: "20270221T044500Z",
    endIso: "20270221T081500Z",
  },
  {
    id: "mehendi-kajri",
    number: "02",
    dayKey: "day-2",
    dayLabel: "Monday, 22 February",
    tithi: "Shukla Tritiya · Afternoon",
    sanskritName: "मेहंदी एवं कजरी उत्सव",
    title: "Emerald Garden Mehendi & Kajri",
    dateDisplay: "22 Feb 2027",
    timeRange: "1:30 PM – 4:45 PM",
    venueArea: "Tulsi Veranda Overlooking the River",
    attire: "Emerald Velvet, Moss Silk & Antique Gold",
    swatches: [
      { name: "Royal Emerald", hex: "#0A261F" },
      { name: "Champagne", hex: "#E5CA8E" },
      { name: "Rose", hex: "#A84452" },
    ],
    description:
      "Artisanal henna amidst hanging mogra garlands, peacock brass lanterns, classical thumri recitals, and Kashmiri saffron kahwa.",
    ritualHighlight: "Attar perfumery bar, lac bangles & live sitar recital",
    image: "/images/ceremony-mehendi.webp",
    startIso: "20270222T080000Z",
    endIso: "20270222T111500Z",
  },
  {
    id: "sangeet-sandhya",
    number: "03",
    dayKey: "day-2",
    dayLabel: "Monday, 22 February",
    tithi: "Shukla Tritiya · Evening",
    sanskritName: "गंगा संध्या एवं संगीत महफ़िल",
    title: "Midnight Sangeet & Royal Mehfil",
    dateDisplay: "22 Feb 2027",
    timeRange: "7:30 PM – 11:30 PM",
    venueArea: "Udayana Rooftop Terrace · Darbhanga Ghat",
    attire: "Midnight Sapphire, Zari Brocade & Bandhgala",
    swatches: [
      { name: "Midnight Blue", hex: "#080D16" },
      { name: "Antique Gold", hex: "#C59B4E" },
      { name: "Royal Wine", hex: "#4E0D1B" },
    ],
    description:
      "Under warm crystal lanterns above the dark shimmering river, family choreographies meet tabla-sarangi jugalbandi and royal Awadhi-Banarasi dining.",
    ritualHighlight: "Classical-contemporary performances & candlelit terrace supper",
    image: "/images/sangeet-raga-veranda.webp",
    startIso: "20270222T140000Z",
    endIso: "20270222T180000Z",
  },
  {
    id: "baraat-vivah",
    number: "04",
    dayKey: "day-3",
    dayLabel: "Tuesday, 23 February",
    tithi: "Shukla Chaturthi · Godhuli Muhurat",
    sanskritName: "नौका बारात, जयमाला एवं शुभ विवाह",
    title: "Bajra Baraat, Varmala & Shubh Vivah",
    dateDisplay: "23 Feb 2027",
    timeRange: "4:45 PM – 10:30 PM",
    venueArea: "Darbhanga Ghat Pier & Palace Mandap",
    attire: "Royal Burgundy, Crimson Silk & Champagne Sherwani",
    swatches: [
      { name: "Imperial Burgundy", hex: "#3E0B16" },
      { name: "Burnished Gold", hex: "#C59B4E" },
      { name: "Warm Ivory", hex: "#F6F0E4" },
    ],
    description:
      "The groom’s Baraat arrives across the Ganga on illuminated royal bajra boats, leading to twilight Varmala on the sandstone steps and Vedic Saptapadi beneath the stars.",
    ritualHighlight: "Royal Bajra boat procession, Varmala & Grand Royal Feast",
    image: "/images/ganga-diyas-twilight.webp",
    startIso: "20270223T111500Z",
    endIso: "20270223T170000Z",
  },
];

export const VEDIC_RITUALS: VedicRitualStep[] = [
  {
    step: 1,
    sanskrit: "काशी यात्रा",
    title: "Kashi Yatra",
    mantra: "विद्या ददाति विनयं, गृहस्थो धर्ममाचरेत्",
    translation:
      "Playfully setting forth for Kashi before embracing the path of shared Grihastha life.",
    meaning:
      "At the palace threshold, the bride’s father welcomes the scholar-groom with a carved hand-fan and parasol, inviting him into lifelong partnership.",
  },
  {
    step: 2,
    sanskrit: "वरमाला",
    title: "Palace Varmala",
    mantra: "मम व्रते ते हृदयं दधामि",
    translation: "I place my heart in harmony with your sacred vow.",
    meaning:
      "Beneath floating river lanterns and temple conches, Nandini and Agastya exchange fragrant mogra and damask rose garlands.",
  },
  {
    step: 3,
    sanskrit: "कन्यादान",
    title: "Kanyadaan",
    mantra: "धर्मे च अर्थे च कामे च नातिचरामि",
    translation: "In righteousness, abundance, and joy, we walk without faltering.",
    meaning:
      "Over sacred Ganga jal, betel leaf, and gold, two distinguished lineages unite in mutual respect and blessing.",
  },
  {
    step: 4,
    sanskrit: "गठबंधन",
    title: "Gathbandhan",
    mantra: "समञ्जन्तु विश्वे देवाः समापो हृदयानि नौ",
    translation: "May the sacred waters bind our two hearts as one.",
    meaning:
      "The gold-zari edge of Nandini’s crimson pallu is knotted to Agastya’s ivory angavastram with sacred mauli, betel nut, and dub grass.",
  },
  {
    step: 5,
    sanskrit: "लाजा होमम्",
    title: "Laja Homam",
    mantra: "इमां लाजामावपामि समृद्धिकरणं तव",
    translation: "I offer puffed rice into the fire for your boundless prosperity.",
    meaning:
      "Together they offer puffed paddy into the Vedic havan kund, honoring family warmth and abundance.",
  },
  {
    step: 6,
    sanskrit: "सप्तपदी",
    title: "Saptapadi",
    mantra: "सखा सप्तपदा भव, सखायौ सप्तपदा बभूव",
    translation: "With seven steps around the sacred fire, we become eternal companions.",
    meaning:
      "Seven measured steps invoking nourishment, strength, prosperity, harmony, progeny, health, and lifelong friendship.",
  },
  {
    step: 7,
    sanskrit: "सिंदूर दान",
    title: "Sindoor & Ashirwad",
    mantra: "सौभाग्यवती भव · आयुष्मान भव",
    translation: "May grace, longevity, and auspicious joy abide with you both.",
    meaning:
      "Crowned with vermilion and blessed with showers of akshata rice from elders beside the quiet river.",
  },
];

export const VENUE_LOGISTICS = [
  {
    label: "By Air · VNS",
    headline: "Lal Bahadur Shastri International Airport",
    timing: "24 km · ~45 mins",
    detail:
      "Wedding concierge teams greet every guest at Arrival Gate 2 with marigold welcomes and private transfers to Assi Ghat Pier.",
  },
  {
    label: "By Royal Bajra",
    headline: "Private Boat Transfer from Assi Pier",
    timing: "12-Minute Scenic Glide",
    detail:
      "Because BrijRama Palace sits directly above historic Darbhanga Ghat, our illuminated wooden bajra boats ferry guests serenely across the water.",
  },
  {
    label: "Heritage Residences",
    headline: "BrijRama Palace & Taj Nadesar",
    timing: "Check-in 21 Feb · 12:00 PM",
    detail:
      "Private royal suites are reserved across BrijRama Palace and Taj Nadesar Palace Gardens. Share your flight details in your RSVP for smooth arrivals.",
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: "gal-1",
    title: "Royal Chiaroscuro Portrait",
    caption: "Nandini & Agastya in crimson Banarasi silk and ivory brocade sherwani.",
    location: "Palace Portrait Studio",
    image: "/images/couple-embrace.webp",
  },
  {
    id: "gal-2",
    title: "Threads of Zardozi",
    caption: "Hand-woven Banarasi gold brocade and raw silk.",
    location: "Varanasi Atelier",
    image: "/images/couple-hands-zardozi.webp",
  },
  {
    id: "gal-3",
    title: "The Sacred Mauli",
    caption: "Henna-adorned hands tying the auspicious crimson thread.",
    location: "Sanctum Courtyard",
    image: "/images/ritual-mauli-hands.webp",
  },
  {
    id: "gal-4",
    title: "Kundan & Polki Heirloom",
    caption: "Emerald, ruby, and uncut diamond bridal adornment.",
    location: "Bridal Trousseau",
    image: "/images/bridal-kundan-detail.webp",
  },
  {
    id: "gal-5",
    title: "Kadamba Courtyard",
    caption: "Brass urlis, fresh marigold petals, and sandstone colonnades.",
    location: "BrijRama Central Court",
    image: "/images/ceremony-haldi.webp",
  },
  {
    id: "gal-6",
    title: "Twilight on the River",
    caption: "Scalloped sandstone pavilions glowing above floating deepams.",
    location: "Darbhanga Ghat",
    image: "/images/hero-kashi-ghat.webp",
  },
];

export const INITIAL_BLESSINGS: KashiBlessing[] = [
  {
    id: "bl-1",
    name: "Pt. Harishankar & Smt. Kavita Tripathi",
    side: "Bride · Upadhyay",
    attending: "yes",
    guests: 3,
    ceremonies: [
      "Kadamba Haldi & Floral Courtyard",
      "Bajra Baraat, Varmala & Shubh Vivah",
    ],
    blessing:
      "May Maa Ganga and Baba Vishwanath bless Nandini and Agastya with timeless harmony and grace.",
    createdAt: "2026-12-01T09:15:00Z",
  },
  {
    id: "bl-2",
    name: "Meenakshi & Vikramaditya Roy",
    side: "Groom · Mishra",
    attending: "yes",
    guests: 2,
    ceremonies: [
      "Emerald Garden Mehendi & Kajri",
      "Midnight Sangeet & Royal Mehfil",
      "Bajra Baraat, Varmala & Shubh Vivah",
    ],
    blessing:
      "Looking forward to gliding across the river on the Bajra Baraat and celebrating your royal union in Varanasi.",
    createdAt: "2026-12-02T14:40:00Z",
  },
  {
    id: "bl-3",
    name: "Rohan & Anoushka Sengupta",
    side: "Friends & Guests",
    attending: "yes",
    guests: 2,
    ceremonies: [
      "Kadamba Haldi & Floral Courtyard",
      "Midnight Sangeet & Royal Mehfil",
      "Bajra Baraat, Varmala & Shubh Vivah",
    ],
    blessing:
      "From morning chai at Assi Ghat to seven Vedic steps at BrijRama Palace—cannot wait to celebrate with you both!",
    createdAt: "2026-12-03T18:20:00Z",
  },
];
