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
  theme: "emerald" | "burgundy" | "saffron" | "velvet";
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
    "“Across sandstone courtyards lit by a thousand diyas, two royal houses gather to celebrate a love written in starlight.”",
};

export const ROYAL_EVENTS: RoyalEvent[] = [
  {
    id: "bagh-e-mehendi",
    number: "01",
    title: "Bagh-e-Mehendi & Folk Noon",
    hindiTag: "मेहंदी उत्सव · Sunlit Courtyard",
    dateLabel: "Wednesday, 24 November 2027",
    timeLabel: "1:00 PM – 5:30 PM",
    venueArea: "Phool Mahal Rose Gardens",
    description:
      "Intricate bridal henna beside blooming rose fountains, kalbeliya folk dancers, saffron thandai, and emerald-gold bangle bars.",
    attire: "Emerald Green, Lime & Sunlit Zari",
    swatches: [
      { name: "Peacock Emerald", hex: "#0F4C3A" },
      { name: "Haldi Gold", hex: "#F59E0B" },
      { name: "Rosewater", hex: "#FB7185" },
    ],
    motif: "mehendi",
    theme: "emerald",
    startIso: "20271124T073000Z",
    endIso: "20271124T120000Z",
  },
  {
    id: "rajwada-sangeet",
    number: "02",
    title: "Rajwada Sangeet & Sufi Mehfil",
    hindiTag: "संगीत महफ़िल · Candlelit Arches",
    dateLabel: "Thursday, 25 November 2027",
    timeLabel: "7:30 PM Onwards",
    venueArea: "Sheesh Mahal Mirror Courtyard",
    description:
      "Beneath crystal chandeliers and sandstone cusped arches—choreographed family dances, live Sufi qawwali, and midnight champagne.",
    attire: "Imperial Crimson, Wine Velvet & Champagne",
    swatches: [
      { name: "Royal Crimson", hex: "#881337" },
      { name: "Antique Gold", hex: "#D4AF37" },
      { name: "Ivory Silk", hex: "#FFF8EB" },
    ],
    motif: "sangeet",
    theme: "burgundy",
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
      "A grand vintage-car and brass-band Baraat arriving at sunset, followed by rose-petal Varmala and seven sacred vows around Agni.",
    attire: "Sindoor Red, Rajputana Saffron & Heritage Bandhgala",
    swatches: [
      { name: "Sindoor Red", hex: "#B91C1C" },
      { name: "Saffron Gold", hex: "#EA580C" },
      { name: "Zardozi Gold", hex: "#FBBF24" },
    ],
    motif: "baraat",
    theme: "saffron",
    startIso: "20271126T113000Z",
    endIso: "20271126T163000Z",
  },
  {
    id: "darbar-reception",
    number: "04",
    title: "Darbar-e-Khas Royal Banquet",
    hindiTag: "शाही प्रीतिभोज · Starlight Feast",
    dateLabel: "Friday, 26 November 2027",
    timeLabel: "8:45 PM Onwards",
    venueArea: "Baradari Reflecting Pool Terrace",
    description:
      "Candlelit silver-thali Rajputana royal banquet beside glowing mashal torches, string quartets, and warm toasts beneath Jodhpur stars.",
    attire: "Jewel-Toned Couture & Evening Zardozi",
    swatches: [
      { name: "Burgundy Velvet", hex: "#580A18" },
      { name: "Royal Gold", hex: "#D4AF37" },
      { name: "Teal Silk", hex: "#115E59" },
    ],
    motif: "mehfil",
    theme: "velvet",
    startIso: "20271126T151500Z",
    endIso: "20271126T193000Z",
  },
];

export const ROYAL_GALLERY = [
  {
    src: "/images/hero-rajwada-couple.jpg",
    alt: "Rhea and Veer on the candlelit Jodhpur palace terrace at twilight",
    caption: "Twilight on the Palace Terrace",
    sub: "Jharokha Reflections",
  },
  {
    src: "/images/couple-jharokha.jpg",
    alt: "Bride and groom holding hands inside a sandstone palace arch",
    caption: "Beneath the Sandstone Arch",
    sub: "Crimson & Antique Gold",
  },
  {
    src: "/images/sangeet-mehfil.jpg",
    alt: "Royal Sangeet Mehfil courtyard with crystal chandeliers and brass diyas",
    caption: "Sheesh Mahal Mehfil",
    sub: "Chandeliers & Diya Glow",
  },
  {
    src: "/images/royal-mandap.jpg",
    alt: "Rose and marigold draped sandstone mandap around sacred Agni",
    caption: "The Sacred Lotus Mandap",
    sub: "Seven Vows at Dusk",
  },
  {
    src: "/images/palace-courtyard.jpg",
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
      "Akhand Saubhagyavati Bhava! May Rhea & Veer's union shine like the golden sandstone of Jodhpur across every season.",
    createdAt: "01 Dec 2026",
  },
  {
    id: "royal-2",
    name: "Meera & Kabir Malhotra",
    relation: "Best Friends · New Delhi",
    attending: "yes",
    guests: 2,
    events: [
      "Bagh-e-Mehendi & Folk Noon",
      "Rajwada Sangeet & Sufi Mehfil",
      "Shahi Baraat, Varmala & Pheras",
    ],
    blessing:
      "Counting down the days to dance under the Sheesh Mahal chandeliers and celebrate the most royal couple we know!",
    createdAt: "02 Dec 2026",
  },
];
