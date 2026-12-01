export interface ArtExhibitionPlate {
  plateNo: string;
  mediumTag: string;
  title: string;
  day: string;
  time: string;
  courtyard: string;
  image: string;
  isoStart: string;
  isoEnd: string;
  curatorialNote: string;
  attirePalette: string;
}

export interface BinduPigment {
  id: string;
  name: string;
  meaning: string;
  hex: string;
}

export interface RsvpEntry {
  id: string;
  name: string;
  attending: "yes" | "no";
  guests: number;
  dietary?: string;
  note: string;
}

export const ART_WEDDING_INFO = {
  invocation: "|| श्री गणेशाय नमः || · SHUBH VIVAH",
  exhibitionTag: "MONOGRAPH NO. 01 · CONTEMPORARY INDIAN EDITION",
  brideFirst: "Tara",
  brideFull: "Tara Sengupta",
  brideParents: "Daughter of Smt. Nandita & Shri Debashis Sengupta",
  brideCity: "Kolkata",
  groomFirst: "Neel",
  groomFull: "Neel Malhotra",
  groomParents: "Son of Smt. Ritu & Shri Sanjay Malhotra",
  groomCity: "Chandigarh",
  manifesto:
    "Inspired by Pichwai linework, Jamini Roy folk geometry, and the sacred Bindu circle — our families invite you to celebrate two artful days in Jaipur.",
  dates: "22 – 23 January 2028",
  targetISO: "2028-01-23T17:15:00+05:30",
  venue: "Kala Bagh Heritage Courtyard",
  city: "Jaipur, Rajasthan",
  address: "JLN Marg Art District, Jaipur 302004",
  stayWindow: "Check-In: Fri, 21 Jan (2:00 PM) – Mon, 24 Jan (11:00 AM)",
  travelNote:
    "Airport & railway chauffeured cars await at Jaipur International (JAI, 15 mins).",
  mapsUrl: "https://maps.google.com/?q=Jawahar+Kala+Kendra+Jaipur",
};

export const ART_PLATES: ArtExhibitionPlate[] = [
  {
    plateNo: "PLATE I",
    mediumTag: "Halad Ochre on Cotton",
    title: "Morning Haldi & Folk Chorus",
    day: "Sat, 22 Jan",
    time: "10:30 AM – 1:00 PM",
    courtyard: "Surya Kund Open Court",
    image: "/images/mandap-bindu-art.jpg",
    isoStart: "20280122T103000",
    isoEnd: "20280122T130000",
    curatorialNote:
      "Hand-ground turmeric pigments, terracotta kulhads of spiced buttermilk, and block-print sunshine drapes.",
    attirePalette: "Raw Ochre, Marigold, Bone Khadi Linen",
  },
  {
    plateNo: "PLATE II",
    mediumTag: "Indigo & Henna Study",
    title: "Pichwai Mehendi Salon",
    day: "Sat, 22 Jan",
    time: "3:30 PM – 6:00 PM",
    courtyard: "Fresco Verandah",
    image: "/images/gond-couple-art.jpg",
    isoStart: "20280122T153000",
    isoEnd: "20280122T180000",
    curatorialNote:
      "Intricate Rajasthani & Bengali alpana henna designs, live block-printing table for guests, and Darjeeling tea.",
    attirePalette: "Bagru Indigo, Leaf Green & Terracotta Cotton",
  },
  {
    plateNo: "PLATE III",
    mediumTag: "Lapis Cobalt & Zari",
    title: "Moonlit Sangeet Soirée",
    day: "Sat, 22 Jan",
    time: "8:00 PM Onwards",
    courtyard: "Raza Pavilion Lawn",
    image: "/images/gond-couple-art.jpg",
    isoStart: "20280122T200000",
    isoEnd: "20280122T235900",
    curatorialNote:
      "Classical percussion meets modern indie fusion beneath a canopy of brass stars and cobalt projection art.",
    attirePalette: "Lapis Blue, Jamdani Silk & Burnished Gold",
  },
  {
    plateNo: "PLATE IV",
    mediumTag: "Sindoor & Fire Sacred Geometry",
    title: "Baraat, Pheras & Gala Supper",
    day: "Sun, 23 Jan",
    time: "5:15 PM Pheras · 8:00 PM Dinner",
    courtyard: "Nine-Square Mandap",
    image: "/images/mandap-bindu-art.jpg",
    isoStart: "20280123T171500",
    isoEnd: "20280123T233000",
    curatorialNote:
      "Hand-painted brass mandap pillars illuminated by camphor lamps, Vedic vows at dusk, and courtyard thali dinner.",
    attirePalette: "Vermilion Crimson, Baluchari Silk & Cream",
  },
];

export const SACRED_PIGMENTS: BinduPigment[] = [
  {
    id: "vermilion",
    name: "Sindoor Vermilion",
    meaning: "Vitality & Auspicious Beginning",
    hex: "#C93A2B",
  },
  {
    id: "cobalt",
    name: "Lapis Cobalt",
    meaning: "Depth & Endless Horizon",
    hex: "#1E3F91",
  },
  {
    id: "ochre",
    name: "Turmeric Ochre",
    meaning: "Warmth & Harvest Joy",
    hex: "#DDA027",
  },
  {
    id: "forest",
    name: "Banarasi Forest",
    meaning: "Harmony & New Growth",
    hex: "#1F5C43",
  },
];

export const INITIAL_RSVPS: RsvpEntry[] = [
  {
    id: "a1",
    name: "Anirudh & Maya Chatterjee",
    attending: "yes",
    guests: 2,
    dietary: "Pure Vegetarian",
    note: "Looking forward to celebrating both Bengal and Punjab traditions in Jaipur.",
  },
  {
    id: "a2",
    name: "Kabir & Natasha Puri",
    attending: "yes",
    guests: 2,
    dietary: "Jain / Sattvik",
    note: "Arriving Friday afternoon — warm blessings to Tara & Neel!",
  },
];
