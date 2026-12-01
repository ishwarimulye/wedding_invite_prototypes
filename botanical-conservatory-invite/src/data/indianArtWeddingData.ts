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
  exhibitionTag: "KALAMKARI & FOLK EDITION · JAIPUR",
  brideFirst: "Tara",
  brideFull: "Tara Sengupta",
  brideParents: "Daughter of Smt. Nandita & Shri Debashis Sengupta",
  brideCity: "Kolkata",
  groomFirst: "Raghav",
  groomFull: "Raghav Sharma",
  groomParents: "Son of Smt. Ritu & Shri Sanjay Sharma",
  groomCity: "Chandigarh",
  manifesto:
    "Inspired by Kalamkari motifs, folk music, and rich indigo-crimson craft — our families invite you to celebrate two vibrant days in Jaipur.",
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
    plateNo: "CHAPTER I",
    mediumTag: "Mehendi & Dholki Music",
    title: "Mehendi & Music",
    day: "Sat, 22 Jan",
    time: "3:30 PM – 6:30 PM",
    courtyard: "Chevron Courtyard",
    image: "/images/gond-couple-art.jpg",
    isoStart: "20280122T153000",
    isoEnd: "20280122T183000",
    curatorialNote:
      "Hand-painted henna artistry, live dholak & folk singing, colourful bandhani cushions, and festive afternoon snacks.",
    attirePalette: "Indigo Blue, Crimson, Leaf Green & Gold",
  },
  {
    plateNo: "CHAPTER II",
    mediumTag: "Halad Ochre & Marigold",
    title: "Morning Haldi Ceremony",
    day: "Sat, 22 Jan",
    time: "10:30 AM – 1:00 PM",
    courtyard: "Surya Kund Open Court",
    image: "/images/mandap-bindu-art.jpg",
    isoStart: "20280122T103000",
    isoEnd: "20280122T130000",
    curatorialNote:
      "Fragrant turmeric paste blessings, earthenware cups of rose-cardamom lassi, and joyful morning music.",
    attirePalette: "Mustard Yellow, Saffron & Warm Cream",
  },
  {
    plateNo: "CHAPTER III",
    mediumTag: "Indigo & Zari Night",
    title: "Starlit Sangeet Soirée",
    day: "Sat, 22 Jan",
    time: "8:00 PM Onwards",
    courtyard: "Royal Indigo Pavilion",
    image: "/images/gond-couple-art.jpg",
    isoStart: "20280122T200000",
    isoEnd: "20280122T235900",
    curatorialNote:
      "Family dances, celebratory toasts, and a sumptuous gala dinner beneath warm lantern strings.",
    attirePalette: "Royal Indigo, Vermilion & Woven Zari",
  },
  {
    plateNo: "CHAPTER IV",
    mediumTag: "Varmala & Seven Vows",
    title: "Baraat, Pheras & Reception",
    day: "Sun, 23 Jan",
    time: "5:15 PM Pheras · 8:00 PM Feast",
    courtyard: "Kalamkari Mandap",
    image: "/images/mandap-bindu-art.jpg",
    isoStart: "20280123T171500",
    isoEnd: "20280123T233000",
    curatorialNote:
      "Festive Baraat arrival, sunset Lotus Varmala exchange, sacred Vedic pheras, and grand celebratory feast.",
    attirePalette: "Vermilion Crimson, Silk Gold & Ivory",
  },
];

export const SACRED_PIGMENTS: BinduPigment[] = [
  {
    id: "vermilion",
    name: "Kalamkari Crimson",
    meaning: "Auspicious Love & Joy",
    hex: "#B8252A",
  },
  {
    id: "cobalt",
    name: "Royal Indigo",
    meaning: "Serenity & Timeless Grace",
    hex: "#222266",
  },
  {
    id: "ochre",
    name: "Halad Gold",
    meaning: "Warmth & Celebration",
    hex: "#DDA027",
  },
  {
    id: "forest",
    name: "Peacock Jade",
    meaning: "Harmony & New Beginnings",
    hex: "#1A695E",
  },
];

export const INITIAL_RSVPS: RsvpEntry[] = [
  {
    id: "a1",
    name: "Anirudh & Maya Chatterjee",
    attending: "yes",
    guests: 2,
    dietary: "Pure Vegetarian",
    note: "Looking forward to celebrating both families in colorful Jaipur!",
  },
  {
    id: "a2",
    name: "Kabir & Natasha Puri",
    attending: "yes",
    guests: 2,
    dietary: "Jain / Sattvik",
    note: "Arriving Friday afternoon — warmest blessings to Tara & Raghav!",
  },
];
