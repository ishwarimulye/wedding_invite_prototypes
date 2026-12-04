export interface StoryChapter {
  id: string;
  roman: string;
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
  surfaceClass: string;
  bgHex: string;
  textHex: string;
  mutedHex: string;
  accentHex: string;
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
  shape: "jharokha" | "oval" | "tall" | "wide";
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
    "Raised amidst Benares Hindustani music mornings and handloom looms in Kabir Chaura, Nandini is a conservation architect restoring heritage stone stepwells.",
  groom: "Agastya",
  groomFull: "Agastya Mishra",
  groomParents: "Son of Smt. Sunita & Shri Suryaprakash Mishra",
  groomNote:
    "Born in Lucknow and drawn to the riverfront libraries of Varanasi, Agastya designs acoustic spaces and classical concert halls across India.",
  datesDisplay: "21 – 23 February 2027",
  muhurthamDisplay: "Tuesday, 23 February 2027 · Godhuli Bela · 6:18 PM",
  muhurthamIso: "2027-02-23T18:18:00+05:30",
  venueName: "BrijRama Palace & Darbhanga Ghat",
  venueCity: "Varanasi, Uttar Pradesh",
  nakshatra: "Rohini × Mrigashira · Shukla Chaturthi",
  sanskritBlessing: "मंगलम् भगवान विष्णुः · मंगलम् पुण्डरीकाक्षः",
};

export const CHAPTER_RAIL = [
  { id: "hero", num: "01", devanagari: "दीप", label: "Patrika" },
  { id: "couple", num: "02", devanagari: "दंपति", label: "The Union" },
  { id: "story", num: "03", devanagari: "कथा", label: "Our Story" },
  { id: "panchang", num: "04", devanagari: "उत्सव", label: "Panchang" },
  { id: "rituals", num: "05", devanagari: "संस्कार", label: "Vedic Vows" },
  { id: "venue", num: "06", devanagari: "घाट", label: "Kashi Ghat" },
  { id: "gallery", num: "07", devanagari: "झरोखा", label: "Atelier" },
  { id: "rsvp", num: "08", devanagari: "आशीर्वाद", label: "RSVP" },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "assi-monsoon",
    roman: "I",
    sanskritTag: "प्रथम मिलन",
    title: "Dawn Chai at Assi Ghat",
    place: "Assi Ghat Steps · 5:45 AM",
    season: "Shravan Monsoon, 2023",
    quote: "Two earthen kulhads, one shared umbrella, and the river awakening.",
    narrative:
      "Nandini was sketching the weathered Chunar sandstone steps after an early rain while Agastya waited for a morning bajra boat carrying acoustic instruments for a Subah-e-Banaras rehearsal. A sudden downpour drew them beneath the same temple portico—where spiced cardamom chai stretched ten minutes into three hours.",
    image: "/images/ganga-diyas-twilight.webp",
  },
  {
    id: "banaras-letters",
    roman: "II",
    sanskritTag: "पत्र संवाद",
    title: "The Chowk Bookshop & Silk Loom",
    place: "Thatheri Bazar & Madanpura",
    season: "Sharad Autumn, 2024",
    quote: "Architecture drawings tucked inside Banarasi brocade swatches.",
    narrative:
      "Between restoration blueprints in Varanasi and studio acoustics in Mumbai, they traded handwritten postcards—pressed mogra petals from Dashashwamedh tucked alongside hand-drawn floorplans and ragas to listen to at midnight.",
    image: "/images/sangeet-raga-veranda.webp",
  },
  {
    id: "ganga-proposal",
    roman: "III",
    sanskritTag: "संकल्प",
    title: "Lanterns Across Dashashwamedh",
    place: "Darbhanga Ghat Pier · Twilight",
    season: "Kartik Purnima, 2025",
    quote: "Under a thousand floating deepams, he asked for seven lifetimes.",
    narrative:
      "On Kartik Purnima, as brass lamps drifted like constellations down the Ganga, Agastya placed an heirloom Kashi gold ring beside a tiny wooden boat—promising a lifetime anchored in the city where their story first found its shore.",
    image: "/images/hero-kashi-ghat.webp",
  },
  {
    id: "sacred-union",
    roman: "IV",
    sanskritTag: "शुभ विवाह",
    title: "Returning to the Riverbank",
    place: "BrijRama Palace Courtyard",
    season: "Magha Shukla, February 2027",
    quote: "Where temple bells meet the quiet breath of the sacred river.",
    narrative:
      "Now our two families gather along the stone terraces of Darbhanga Ghat to celebrate three sunlit days of turmeric, jasmine, classical ragas, and seven Vedic steps by the holy waters.",
    image: "/images/jharokha-garlands.webp",
  },
];

export const PANCHANG_DAYS = [
  {
    key: "day-1" as const,
    day: "Day 01",
    date: "21 Feb",
    tithi: "Phalguna Shukla Dwitiya",
    mood: "Turmeric & Jasmine",
  },
  {
    key: "day-2" as const,
    day: "Day 02",
    date: "22 Feb",
    tithi: "Phalguna Shukla Tritiya",
    mood: "Kajri & Twilight Mehfil",
  },
  {
    key: "day-3" as const,
    day: "Day 03",
    date: "23 Feb",
    tithi: "Phalguna Shukla Chaturthi",
    mood: "Bajra Baraat & Shubh Vivah",
  },
];

export const CEREMONIES: CeremonyEvent[] = [
  {
    id: "haldi-ubtan",
    number: "01",
    dayKey: "day-1",
    dayLabel: "Sunday, 21 February",
    tithi: "Pratah Muhurat · Shukla Dwitiya",
    sanskritName: "हरिद्रा लेपन एवं पुष्प होली",
    title: "Kadamba Haldi & Phoolon Ki Holi",
    dateDisplay: "21 Feb 2027",
    timeRange: "10:15 AM – 1:45 PM",
    venueArea: "Sunlit Sandstone Courtyard · BrijRama",
    attire: "Raw Chanderi Saffron, Marigold & Ivory",
    swatches: [
      { name: "Kadamba Yellow", hex: "#E5A93B" },
      { name: "Kora Ivory", hex: "#F7EFE1" },
      { name: "Genda Orange", hex: "#D95F18" },
    ],
    description:
      "A fragrant morning of raw turmeric, sandalwood ubtan, mango-leaf blessings, and joyful showers of fresh marigold and rose petals accompanied by folk dholak songs.",
    ritualHighlight: "Thandai service, live marigold showers & Banarasi chaat counter",
    image: "/images/ceremony-haldi.webp",
    surfaceClass: "bg-[#DF9B2C]",
    bgHex: "#DF9B2C",
    textHex: "#1F1209",
    mutedHex: "#4E3012",
    accentHex: "#7A1612",
    startIso: "20270221T044500Z",
    endIso: "20270221T081500Z",
  },
  {
    id: "mehendi-kajri",
    number: "02",
    dayKey: "day-2",
    dayLabel: "Monday, 22 February",
    tithi: "Madhyahna · Shukla Tritiya",
    sanskritName: "मेहंदी एवं कजरी उत्सव",
    title: "Paan-Garden Mehendi & Kajri Afternoon",
    dateDisplay: "22 Feb 2027",
    timeRange: "1:30 PM – 4:45 PM",
    venueArea: "Tulsi Veranda Overlooking the Ganga",
    attire: "Paan Emerald, Lotus Pink & Handloom Cotton-Silk",
    swatches: [
      { name: "Paan Emerald", hex: "#133A2E" },
      { name: "Kamal Rose", hex: "#C85A6B" },
      { name: "Antique Zari", hex: "#D4A359" },
    ],
    description:
      "Intricate bridal and guest henna artistry amidst hanging mogra jasmine garlands, classical Banarasi thumri & kajri vocals, and brass samovars pouring saffron kahwa.",
    ritualHighlight: "Lac bangle atelier, attar perfume bar & live sitar recital",
    image: "/images/ceremony-mehendi.webp",
    surfaceClass: "bg-[#133A2E]",
    bgHex: "#133A2E",
    textHex: "#F7EDE0",
    mutedHex: "#CBE0D5",
    accentHex: "#F0CA86",
    startIso: "20270222T080000Z",
    endIso: "20270222T111500Z",
  },
  {
    id: "sangeet-sandhya",
    number: "03",
    dayKey: "day-2",
    dayLabel: "Monday, 22 February",
    tithi: "Nishitha · Shukla Tritiya",
    sanskritName: "गंगा संध्या एवं संगीत महफ़िल",
    title: "Sangeet & Moonlit River Mehfil",
    dateDisplay: "22 Feb 2027",
    timeRange: "7:30 PM – 11:30 PM",
    venueArea: "Udayana Rooftop Terrace · Darbhanga Ghat",
    attire: "Banarasi Indigo, Peacock Teal & Zari Brocade",
    swatches: [
      { name: "Ganga Indigo", hex: "#0B2E36" },
      { name: "Zari Gold", hex: "#D4A359" },
      { name: "Deep Plum", hex: "#581C38" },
    ],
    description:
      "Beneath a canopy of glass fanoos lanterns above the shimmering river, both families present classical-meets-folk performances, tabla jugalbandi, and late-night Malaiyo & Kashi sweets.",
    ritualHighlight: "Family dance showcase, tabla-sarangi fusion & moonlit river dinner",
    image: "/images/sangeet-raga-veranda.webp",
    surfaceClass: "bg-[#0B2E36]",
    bgHex: "#0B2E36",
    textHex: "#F7EDE0",
    mutedHex: "#BCD3D7",
    accentHex: "#F0CA86",
    startIso: "20270222T140000Z",
    endIso: "20270222T180000Z",
  },
  {
    id: "baraat-vivah",
    number: "04",
    dayKey: "day-3",
    dayLabel: "Tuesday, 23 February",
    tithi: "Godhuli Muhurat · Shukla Chaturthi",
    sanskritName: "नौका बारात, जयमाला एवं सप्तपदी",
    title: "Bajra Baraat, Varmala & Shubh Vivah",
    dateDisplay: "23 Feb 2027",
    timeRange: "4:45 PM – 10:30 PM",
    venueArea: "Darbhanga Stone Ghat & Riverfront Mandap",
    attire: "Banarasi Sindoor Crimson, Ivory Silk & Gold Zari",
    swatches: [
      { name: "Sindoor Red", hex: "#9E221B" },
      { name: "Katan Gold", hex: "#D4A359" },
      { name: "Chunar Cream", hex: "#F5EAD8" },
    ],
    description:
      "The groom’s Baraat arrives across the water in illuminated wooden bajra boats flanked by shehnai players, leading into twilight Varmala on the ghat steps and Vedic Saptapadi around the sacred riverfront Agni.",
    ritualHighlight: "Illuminated river Bajra procession, Ganga Aarti Varmala & Grand Sattvik Bhoj",
    image: "/images/ganga-diyas-twilight.webp",
    surfaceClass: "bg-[#7A1816]",
    bgHex: "#7A1816",
    textHex: "#FAF0E1",
    mutedHex: "#ECCAC2",
    accentHex: "#F2C97D",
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
    translation: "Playfully setting off for Kashi before choosing the path of Grihastha life together.",
    meaning:
      "In a cherished pre-mandap tradition, the bride’s father persuades the scholar-groom at the palace gate with a hand-fan and umbrella to embrace shared household dharma.",
  },
  {
    step: 2,
    sanskrit: "वरमाला",
    title: "Ghat Varmala",
    mantra: "मम व्रते ते हृदयं दधामि",
    translation: "I place my heart in harmony with your sacred vow.",
    meaning:
      "Exchanging fragrant mogra and lotus garlands on the candlelit stone steps as conch shells sound across the river.",
  },
  {
    step: 3,
    sanskrit: "कन्यादान",
    title: "Kanyadaan",
    mantra: "धर्मे च अर्थे च कामे च नातिचरामि",
    translation: "In righteousness, abundance, and joy, we walk without faltering.",
    meaning:
      "Her parents entrust Nandini’s hand over sacred Ganga jal, betel leaf, and turmeric—uniting two lineages in mutual reverence.",
  },
  {
    step: 4,
    sanskrit: "गठबंधन",
    title: "Gathbandhan",
    mantra: "समञ्जन्तु विश्वे देवाः समापो हृदयानि नौ",
    translation: "May the sacred waters bind our two hearts as one.",
    meaning:
      "The edge of Nandini’s crimson Banarasi pallu and Agastya’s gold angavastram are knotted with betel nut, coin, and dub grass.",
  },
  {
    step: 5,
    sanskrit: "लाजा होमम्",
    title: "Laja Homam",
    mantra: "इमां लाजामावपामि समृद्धिकरणं तव",
    translation: "I offer puffed rice into the fire for your boundless prosperity.",
    meaning:
      "Nandini’s brother places puffed paddy into her palms, which she and Agastya offer jointly into the Vedic havan kund.",
  },
  {
    step: 6,
    sanskrit: "सप्तपदी",
    title: "Saptapadi",
    mantra: "सखा सप्तपदा भव, सखायौ सप्तपदा बभूव",
    translation: "With seven steps together around the fire, we become lifelong friends.",
    meaning:
      "Seven measured steps across rice mounds invoking nourishment, strength, prosperity, harmony, progeny, health, and eternal friendship.",
  },
  {
    step: 7,
    sanskrit: "सिंदूर दान",
    title: "Sindoor & Ashirwad",
    mantra: "सौभाग्यवती भव · आयुष्मान भव",
    translation: "May auspicious grace and longevity abide with you both.",
    meaning:
      "With vermilion and showers of akshata rice from elders, the union is blessed beneath the stars of Kashi.",
  },
];

export const VENUE_LOGISTICS = [
  {
    id: "air",
    label: "By Air · VNS",
    headline: "Lal Bahadur Shastri International Airport",
    detail:
      "45 minutes from the ghat sanctuary. Dedicated wedding hospitality ambassadors greet every arrival at Gate 2 with marigold welcomes and chauffeured coaches to Assi Pier.",
    timing: "24 km · ~45 mins",
  },
  {
    id: "boat",
    label: "By Bajra Boat",
    headline: "Private Wooden Bajra Transfer from Assi Ghat",
    detail:
      "Because BrijRama Palace perches directly over the historic stone ghats above narrow lanes, our illuminated ceremonial boats ferry guests quietly along the river in 12 minutes.",
    timing: "Assi Pier → Darbhanga Ghat · 12 mins",
  },
  {
    id: "stay",
    label: "Heritage Stays",
    headline: "BrijRama Palace & Taj Nadesar Sanctuary",
    detail:
      "Room blocks are reserved at BrijRama Palace on Darbhanga Ghat and at Taj Nadesar Palace Gardens. Kindly confirm your arrival flight in your RSVP for seamless boat coordination.",
    timing: "Check-in 21 Feb · 12:00 PM",
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: "gal-1",
    title: "Evening Deepa-Daana",
    caption: "Floating brass diyas along Darbhanga Ghat before dusk.",
    location: "Dashashwamedh & Darbhanga Ghat",
    image: "/images/hero-kashi-ghat.webp",
    shape: "wide",
  },
  {
    id: "gal-2",
    title: "Katan Silk & Zari",
    caption: "Carved Chunar sandstone jharokha draped in mogra and marigold.",
    location: "BrijRama Jharokha Suite",
    image: "/images/jharokha-garlands.webp",
    shape: "jharokha",
  },
  {
    id: "gal-3",
    title: "Paan-Garden Mehendi",
    caption: "Henna cones, peacock lanterns, and jasmine garlands overlooking the river.",
    location: "Tulsi Veranda",
    image: "/images/ceremony-mehendi.webp",
    shape: "oval",
  },
  {
    id: "gal-4",
    title: "Kadamba Courtyard",
    caption: "Brass urlis, marigold showers, and morning ragas.",
    location: "Palace Central Courtyard",
    image: "/images/ceremony-haldi.webp",
    shape: "tall",
  },
  {
    id: "gal-5",
    title: "Chunar Sandstone Elevation",
    caption: "200-year-old heritage palace rising above the Ganga.",
    location: "Darbhanga Ghat",
    image: "/images/venue-brijrama-palace.webp",
    shape: "wide",
  },
  {
    id: "gal-6",
    title: "Sitar & Sandhya Mehfil",
    caption: "Twilight classical ragas beneath peacock brass lanterns.",
    location: "Udayana Rooftop Terrace",
    image: "/images/sangeet-raga-veranda.webp",
    shape: "jharokha",
  },
];

export const INITIAL_BLESSINGS: KashiBlessing[] = [
  {
    id: "bl-1",
    name: "Pt. Harishankar & Smt. Kavita Tripathi",
    side: "Bride · Upadhyay",
    attending: "yes",
    guests: 3,
    ceremonies: ["Kadamba Haldi & Phoolon Ki Holi", "Bajra Baraat, Varmala & Shubh Vivah"],
    blessing:
      "May Maa Ganga and Baba Vishwanath shower eternal harmony upon Nandini and Agastya as they begin their Grihastha yatra.",
    createdAt: "2026-12-01T09:15:00Z",
  },
  {
    id: "bl-2",
    name: "Meenakshi & Vikramaditya Roy",
    side: "Groom · Mishra",
    attending: "yes",
    guests: 2,
    ceremonies: [
      "Paan-Garden Mehendi & Kajri Afternoon",
      "Sangeet & Moonlit River Mehfil",
      "Bajra Baraat, Varmala & Shubh Vivah",
    ],
    blessing:
      "Counting down the days to glide along the Ganga on the Bajra Baraat. Wishing you both music, laughter, and timeless devotion.",
    createdAt: "2026-12-02T14:40:00Z",
  },
  {
    id: "bl-3",
    name: "Rohan & Anoushka Sengupta",
    side: "Friends & Guests",
    attending: "yes",
    guests: 2,
    ceremonies: [
      "Kadamba Haldi & Phoolon Ki Holi",
      "Sangeet & Moonlit River Mehfil",
      "Bajra Baraat, Varmala & Shubh Vivah",
    ],
    blessing:
      "From Assi Ghat monsoon chai to seven sacred steps—so joyful to witness your forever in Banaras!",
    createdAt: "2026-12-03T18:20:00Z",
  },
];
