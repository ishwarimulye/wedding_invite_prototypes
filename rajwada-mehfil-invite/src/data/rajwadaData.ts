export interface RoyalEvent {
  id: string;
  number: string;
  title: string;
  hindiTag: string;
  dateLabel: string;
  timeLabel: string;
  venueArea: string;
  description: string;
  attire: string;
  swatches: { name: string; hex: string }[];
  motif: "mehendi" | "sangeet" | "baraat" | "mehfil";
  theme: "peacock" | "aubergine" | "obsidian" | "garnet";
  startIso: string;
  endIso: string;
}

export interface RoyalBlessing {
  id: string;
  name: string;
  relation: string;
  attending: "yes" | "no";
  guests: number;
  events: string[];
  blessing: string;
  createdAt: string;
}

export const ROYAL_COUPLE = {
  bride: "Rhea",
  brideFull: "Kunwari Rhea Rathore",
  brideParents: "Maharajkumari Gayatri & Thakur Mahendra Singh Rathore",
  groom: "Veer",
  groomFull: "Kunwar Veer Singhania",
  groomParents: "Rani Devayani & Kunwar Raghavendra Singhania",
  families: "Rathore & Singhania",
  weddingDates: "24 – 26 November 2027",
  muhurthamIso: "2027-11-26T19:15:00+05:30",
  muhurthamDisplay: "Friday, 26 November 2027 · 7:15 PM IST",
  venueName: "Umaid Heritage Haveli & Sheesh Mahal",
  venueCity: "Jodhpur, Rajasthan",
  venueAddress: "Ratanada Palace Road, Jodhpur 342001, Rajasthan",
  mapsUrl: "https://maps.google.com/?q=Umaid+Bhawan+Road+Jodhpur+Rajasthan",
  hashtag: "#RheaVeerKiShaadi",
  quote:
    "“Across mirror-inlaid corridors and tranquil palace waters, two royal houses gather for a love written in starlight.”",
};

export const ROYAL_EVENTS: RoyalEvent[] = [
  {
    id: "bagh-e-mehendi",
    number: "01",
    title: "Bagh-e-Mehendi & Pearl Noon",
    hindiTag: "मेहंदी उत्सव · Tuberose Courtyard",
    dateLabel: "Wednesday, 24 November 2027",
    timeLabel: "1:00 PM – 5:30 PM",
    venueArea: "Phool Mahal Fountain Gardens",
    description:
      "Intricate bridal henna beside blooming tuberose fountains, folk Manganiyar ballads, saffron kahwa, and custom-crafted lac bangles.",
    attire: "Peacock Slate, Champagne & Rose Quartz",
    swatches: [
      { name: "Peacock Slate", hex: "#0B2C32" },
      { name: "Champagne Foil", hex: "#DFBD69" },
      { name: "Rose Quartz", hex: "#E4B7C2" },
    ],
    motif: "mehendi",
    theme: "peacock",
    startIso: "20271124T073000Z",
    endIso: "20271124T120000Z",
  },
  {
    id: "rajwada-sangeet",
    number: "02",
    title: "Sheesh Mahal Sufi Mehfil",
    hindiTag: "संगीत महफ़िल · Chandeliers & Mirrorwork",
    dateLabel: "Thursday, 25 November 2027",
    timeLabel: "7:30 PM Onwards",
    venueArea: "Sheesh Mahal Mirror Courtyard",
    description:
      "Beneath hand-blown crystal chandeliers and champagne silk drapes—choreographed family ensembles, Sufi qawwali, and midnight toasts.",
    attire: "Imperial Aubergine, Burnished Gold & Silk",
    swatches: [
      { name: "Aubergine Plum", hex: "#3B0D36" },
      { name: "Burnished Gold", hex: "#DFBD69" },
      { name: "Pearl Alabaster", hex: "#FAF4EA" },
    ],
    motif: "sangeet",
    theme: "aubergine",
    startIso: "20271125T140000Z",
    endIso: "20271125T183000Z",
  },
  {
    id: "shahi-baraat-pheras",
    number: "03",
    title: "Shahi Baraat, Varmala & Pheras",
    hindiTag: "शाही बारात व सप्तपदी · Twilight Sacred Fire",
    dateLabel: "Friday, 26 November 2027",
    timeLabel: "5:00 PM Baraat · 7:15 PM Muhurtham",
    venueArea: "Lotus Lake Sandstone Mandap",
    description:
      "A royal vintage-car and brass-band Baraat arriving at dusk, followed by jasmine Varmala and seven sacred steps around the glowing Agni.",
    attire: "Zardozi Plum, Garnet Red & Ivory Bandhgala",
    swatches: [
      { name: "Sindoor Garnet", hex: "#8F1D3A" },
      { name: "Champagne Gold", hex: "#F6E4B4" },
      { name: "Obsidian Silk", hex: "#14090F" },
    ],
    motif: "baraat",
    theme: "obsidian",
    startIso: "20271126T113000Z",
    endIso: "20271126T163000Z",
  },
  {
    id: "darbar-reception",
    number: "04",
    title: "Darbar-e-Khas Royal Banquet",
    hindiTag: "शाही प्रीतिभोज · Candlelit Reflection Pool",
    dateLabel: "Friday, 26 November 2027",
    timeLabel: "8:45 PM Onwards",
    venueArea: "Baradari Reflecting Pool Terrace",
    description:
      "Candlelit silver-service Rajputana feast beside glowing mashal torches, chamber strings, and warm blessings beneath desert stars.",
    attire: "Haute Couture Zardozi & Champagne Velvet",
    swatches: [
      { name: "Garnet Velvet", hex: "#6B122C" },
      { name: "Antique Brass", hex: "#DFBD69" },
      { name: "Midnight Teal", hex: "#0B2C32" },
    ],
    motif: "mehfil",
    theme: "garnet",
    startIso: "20271126T151500Z",
    endIso: "20271126T193000Z",
  },
];

export const ROYAL_GALLERY = [
  {
    src: "/images/hero-rajwada-couple.webp",
    alt: "Rhea and Veer on the candlelit Jodhpur palace terrace at twilight",
    caption: "Twilight on the Palace Terrace",
    sub: "Jharokha Reflections",
  },
  {
    src: "/images/couple-jharokha.webp",
    alt: "Bride in couture plum-gold zardozi and groom in champagne sherwani inside Sheesh Mahal",
    caption: "Inside the Sheesh Mahal",
    sub: "Polki & Zardozi",
  },
  {
    src: "/images/sangeet-mehfil.webp",
    alt: "Champagne silk draped royal Sangeet Mehfil courtyard with crystal chandeliers",
    caption: "The Champagne Mehfil",
    sub: "Chandeliers & Floating Candles",
  },
  {
    src: "/images/royal-mandap.webp",
    alt: "Jasmine and blush-rose draped lakeside mandap with sacred Agni",
    caption: "The Lakeside Lotus Mandap",
    sub: "Seven Vows at Dusk",
  },
  {
    src: "/images/palace-courtyard.webp",
    alt: "Umaid Heritage Haveli courtyard illuminated at dusk",
    caption: "Umaid Heritage Haveli",
    sub: "Jodhpur, Rajasthan",
  },
];

export const INITIAL_ROYAL_BLESSINGS: RoyalBlessing[] = [
  {
    id: "royal-1",
    name: "Rajmata Gayatri & Rao Vikram Singh",
    relation: "Udaipur Royal Family",
    attending: "yes",
    guests: 4,
    events: ["Shahi Baraat, Varmala & Pheras", "Darbar-e-Khas Royal Banquet"],
    blessing:
      "Akhand Saubhagyavati Bhava! May Rhea & Veer's union shine like polished champagne gold across every season.",
    createdAt: "01 Dec 2026",
  },
  {
    id: "royal-2",
    name: "Meera & Kabir Malhotra",
    relation: "Best Friends · New Delhi",
    attending: "yes",
    guests: 2,
    events: [
      "Bagh-e-Mehendi & Pearl Noon",
      "Sheesh Mahal Sufi Mehfil",
      "Shahi Baraat, Varmala & Pheras",
    ],
    blessing:
      "Counting down the days to dance under the Sheesh Mahal chandeliers and celebrate the most radiant couple we know!",
    createdAt: "02 Dec 2026",
  },
];
