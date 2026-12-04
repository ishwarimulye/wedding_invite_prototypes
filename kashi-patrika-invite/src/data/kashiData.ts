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
  brideRole: "The Architect of Quiet Courtyards",
  brideParents: "Daughter of Smt. Vasundhara & Pt. Raghavendra Upadhyay",
  brideNote:
    "Raised amidst Benares morning ragas and Chunar stone colonnades in Kabir Chaura, Nandini spends her days restoring ancient stepwells and sunlit palace pavilions.",
  groom: "Agastya",
  groomFull: "Agastya Mishra",
  groomRole: "The Keeper of Classical Ragas",
  groomParents: "Son of Smt. Sunita & Shri Suryaprakash Mishra",
  groomNote:
    "Born in Lucknow and forever drawn to the riverfront acoustics of Kashi, Agastya designs symphony spaces where timber, stone, and melody breathe as one.",
  datesDisplay: "21 – 23 February 2027",
  muhurthamDisplay: "Tuesday, 23 February 2027 · Godhuli Bela · 6:18 PM",
  muhurthamIso: "2027-02-23T18:18:00+05:30",
  venueName: "BrijRama Palace & Darbhanga Ghat",
  venueCity: "Varanasi, Uttar Pradesh",
  nakshatra: "Rohini × Mrigashira · Magha Shukla Chaturthi",
  sanskritBlessing: "मंगलम् भगवान विष्णुः · मंगलम् पुण्डरीकाक्षः",
};

export const CHAPTER_RAIL = [
  { id: "hero", num: "I", label: "Prologue" },
  { id: "couple", num: "II", label: "Two Souls" },
  { id: "story", num: "III", label: "Love Story" },
  { id: "panchang", num: "IV", label: "Celebrations" },
  { id: "rituals", num: "V", label: "Seven Vows" },
  { id: "venue", num: "VI", label: "The Palace" },
  { id: "gallery", num: "VII", label: "Painted Folio" },
  { id: "rsvp", num: "VIII", label: "Epilogue · RSVP" },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "assi-monsoon",
    num: "01",
    sanskritTag: "प्रथम मिलन · The First Chapter",
    title: "Rain Beneath the Sandstone Portico",
    place: "Assi Ghat Steps · Dawn",
    season: "Shravan Monsoon, 2023",
    quote: "Two earthen kulhads, one sudden monsoon shower, and the quiet river awakening in gold.",
    narrative:
      "She was sketching carved sandstone steps still glistening from dawn rain; he was waiting for a wooden bajra boat carrying sitars for a sunrise recital. When the skies opened above Assi Ghat, both stepped under the same scalloped portico—and three hours of conversation passed before either noticed the rain had stopped.",
    image: "/images/story-sandstone-boats.webp",
  },
  {
    id: "banaras-letters",
    num: "02",
    sanskritTag: "पत्र संवाद · Letters Across Cities",
    title: "Pressed Jasmine & Midnight Ragas",
    place: "Kabir Chaura & Lucknow",
    season: "Sharad Autumn, 2024",
    quote: "Handwritten letters tucked between architectural drawings and Banarasi silk swatches.",
    narrative:
      "For a year of long-distance projects, their love lived in envelopes—dried mogra blossoms from evening aarti folded inside architectural blueprints, answered by cassette recordings of Raag Yaman played on quiet verandas.",
    image: "/images/sangeet-raga-veranda.webp",
  },
  {
    id: "ganga-proposal",
    num: "03",
    sanskritTag: "संकल्प · The River Promise",
    title: "A Thousand Lanterns at Dashashwamedh",
    place: "Darbhanga Ghat Pier · Twilight",
    season: "Kartik Purnima, 2025",
    quote: "When brass deepams turned the dark Ganga into a river of stars, he asked for forever.",
    narrative:
      "On the luminous evening of Kartik Purnima, as thousands of earthen lamps drifted downstream past ancient temple spires, Agastya placed an heirloom gold ring in Nandini’s palm and promised a lifetime anchored to the shore where their story began.",
    image: "/images/ganga-diyas-twilight.webp",
  },
  {
    id: "sacred-union",
    num: "04",
    sanskritTag: "शुभ विवाह · Returning Home",
    title: "The Royal Union at BrijRama",
    place: "BrijRama Palace Courtyard",
    season: "February, 2027",
    quote: "Now the river that brought them together welcomes every heart they love.",
    narrative:
      "Four years after that monsoon morning, Nandini and Agastya invite you back to the 1812 sandstone terraces of Darbhanga Ghat to turn the next page—three days of turmeric, jasmine, music, and seven sacred vows.",
    image: "/images/ceremony-mehendi.webp",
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
    title: "The Sunlit Courtyard — Kadamba Haldi",
    dateDisplay: "21 Feb 2027",
    timeRange: "10:15 AM – 1:45 PM",
    venueArea: "Chunar Sandstone Courtyard · BrijRama Palace",
    attire: "Ivory Chanderi, Marigold Gold & Raw Silk",
    swatches: [
      { name: "Turmeric Gold", hex: "#D69A32" },
      { name: "Ivory Silk", hex: "#F6F0E4" },
      { name: "Saffron", hex: "#C86420" },
    ],
    description:
      "Our story opens in morning sunlight: hammered brass urlis filled with rose petals, fragrant sandalwood and turmeric paste, mango-leaf torans swaying in the breeze, and gentle folk melodies.",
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
    title: "The Emerald Veranda — Mehendi & Kajri",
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
      "As afternoon light softens across the river, henna artists trace paisley motifs amidst hanging mogra jasmine, peacock brass lanterns, and timeless Benares kajri songs.",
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
    title: "The Moonlit Terrace — Sangeet Mehfil",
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
      "When dusk settles over the ghats, sitar and tabla awaken beneath glowing lanterns—two families celebrating with song, storytelling dances, and candlelit supper.",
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
    title: "The Riverfront Vows — Bajra Baraat & Vivah",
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
      "Illuminated wooden bajra boats glide across the Ganga bearing the Baraat to Darbhanga Pier, followed by twilight Varmala on the steps and seven Vedic promises beside the sacred fire.",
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
      "Before stepping onto life’s shared path, honoring learning, humility, and grace.",
    meaning:
      "At the palace threshold, the bride’s father greets the scholar-groom with a carved hand-fan and parasol, inviting him into lifelong companionship.",
  },
  {
    step: 2,
    sanskrit: "वरमाला",
    title: "Palace Varmala",
    mantra: "मम व्रते ते हृदयं दधामि",
    translation: "I place my heart in harmony with your sacred vow.",
    meaning:
      "As evening temple conches echo across the water, two fragrant garlands of jasmine and damask roses unite their destinies.",
  },
  {
    step: 3,
    sanskrit: "कन्यादान",
    title: "Kanyadaan",
    mantra: "धर्मे च अर्थे च कामे च नातिचरामि",
    translation: "In righteousness, abundance, and joy, we walk without faltering.",
    meaning:
      "Over sacred Ganga jal, betel leaf, and gold, two families entrust their deepest love and heritage to one another.",
  },
  {
    step: 4,
    sanskrit: "गठबंधन",
    title: "Gathbandhan",
    mantra: "समञ्जन्तु विश्वे देवाः समापो हृदयानि नौ",
    translation: "May the sacred waters bind our two hearts as one.",
    meaning:
      "Crimson Banarasi silk is knotted to ivory gold-zari with sacred thread, betel nut, and dub grass—an unbreakable emblem of shared life.",
  },
  {
    step: 5,
    sanskrit: "लाजा होमम्",
    title: "Laja Homam",
    mantra: "इमां लाजामावपामि समृद्धिकरणं तव",
    translation: "I offer puffed rice into the fire for your boundless prosperity.",
    meaning:
      "Together they offer puffed paddy into the glowing havan kund, honoring family warmth and gratitude.",
  },
  {
    step: 6,
    sanskrit: "सप्तपदी",
    title: "Saptapadi",
    mantra: "सखा सप्तपदा भव, सखायौ सप्तपदा बभूव",
    translation: "With seven steps around the sacred fire, we become eternal companions.",
    meaning:
      "Seven measured steps invoking nourishment, strength, prosperity, harmony, family, health, and lifelong friendship.",
  },
  {
    step: 7,
    sanskrit: "सिंदूर दान",
    title: "Sindoor & Ashirwad",
    mantra: "सौभाग्यवती भव · आयुष्मान भव",
    translation: "May grace, longevity, and auspicious joy abide with you both.",
    meaning:
      "Crowned with vermilion and showered with akshata rice blessings from elders beneath the Kashi night sky.",
  },
];

export const VENUE_LOGISTICS = [
  {
    label: "By Air · VNS",
    headline: "Lal Bahadur Shastri International Airport",
    timing: "24 km · ~45 mins",
    detail:
      "Our hospitality team greets every arrival at Gate 2 with marigold garlands and private transfers to Assi Ghat Pier.",
  },
  {
    label: "By Royal Bajra",
    headline: "Twilight Boat Transfer from Assi Pier",
    timing: "12-Minute Scenic Glide",
    detail:
      "Rising directly above Darbhanga Ghat’s historic stone steps, BrijRama Palace is reached most magically by illuminated wooden bajra boats.",
  },
  {
    label: "Palace Suites",
    headline: "BrijRama Palace & Taj Nadesar",
    timing: "Check-in 21 Feb · 12:00 PM",
    detail:
      "Suites are reserved across both heritage sanctuaries. Kindly note your flight itinerary in your RSVP for seamless pier transfers.",
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: "gal-1",
    title: "Twilight Along Darbhanga Ghat",
    caption: "Scalloped sandstone pavilions glowing above floating river deepams.",
    location: "Darbhanga Ghat · Dusk",
    image: "/images/hero-kashi-ghat.webp",
  },
  {
    id: "gal-2",
    title: "The Garlanded Jharokha",
    caption: "Carved Chunar sandstone arches draped in mogra and marigold.",
    location: "Palace Pavilion",
    image: "/images/jharokha-garlands.webp",
  },
  {
    id: "gal-3",
    title: "Kadamba Courtyard Offerings",
    caption: "Hammered brass urlis, rose petals, and golden turmeric ubtan.",
    location: "Central Sandstone Court",
    image: "/images/ceremony-haldi.webp",
  },
  {
    id: "gal-4",
    title: "The Emerald Veranda",
    caption: "Peacock brass lanterns, jasmine garlands, and afternoon ragas.",
    location: "Tulsi Veranda",
    image: "/images/ceremony-mehendi.webp",
  },
  {
    id: "gal-5",
    title: "Sitar & Sandhya Lanterns",
    caption: "Evening melody overlooking wooden boats along the Ganga.",
    location: "Udayana Terrace",
    image: "/images/sangeet-raga-veranda.webp",
  },
  {
    id: "gal-6",
    title: "A Thousand River Deepams",
    caption: "Floating brass lamps mirroring the crescent moon above Kashi.",
    location: "Sacred Riverfront",
    image: "/images/ganga-diyas-twilight.webp",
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
      "The Sunlit Courtyard — Kadamba Haldi",
      "The Riverfront Vows — Bajra Baraat & Vivah",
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
      "The Emerald Veranda — Mehendi & Kajri",
      "The Moonlit Terrace — Sangeet Mehfil",
      "The Riverfront Vows — Bajra Baraat & Vivah",
    ],
    blessing:
      "Counting down to gliding along the river on the Bajra Baraat and celebrating your story in Varanasi.",
    createdAt: "2026-12-02T14:40:00Z",
  },
  {
    id: "bl-3",
    name: "Rohan & Anoushka Sengupta",
    side: "Friends & Guests",
    attending: "yes",
    guests: 2,
    ceremonies: [
      "The Sunlit Courtyard — Kadamba Haldi",
      "The Moonlit Terrace — Sangeet Mehfil",
      "The Riverfront Vows — Bajra Baraat & Vivah",
    ],
    blessing:
      "From morning chai at Assi Ghat to seven Vedic steps at BrijRama Palace—cannot wait to witness your forever!",
    createdAt: "2026-12-03T18:20:00Z",
  },
];
