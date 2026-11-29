export interface MarathiRitual {
  code: string;
  marathiTitle: string;
  title: string;
  shortTitle: string;
  day: string;
  time: string;
  location: string;
  image: string;
  isoStart: string;
  isoEnd: string;
  description: string;
  attire: string;
  swatches: { name: string; hex: string }[];
}

export interface PangatCourse {
  name: string;
  marathi: string;
  detail: string;
}

export interface RsvpEntry {
  id: string;
  name: string;
  attending: "yes" | "no";
  guests: number;
  dietary?: string;
  note: string;
}

export const MARATHI_INVITE = {
  invocation: "|| श्री गणेशाय नमः ||",
  marathiBanner: "सस्नेह निमंत्रण · शुभमंगल सावधान",
  brideFirst: "Saee",
  brideFull: "Saee Deshpande",
  brideParents: "Daughter of Smt. Anjali & Shri Shriram Deshpande (Pune)",
  groomFirst: "Atharva",
  groomFull: "Atharva Kulkarni",
  groomParents: "Son of Smt. Vandana & Shri Milind Kulkarni (Nashik)",
  familiesLine:
    "The Deshpande & Kulkarni families warmly welcome you to bless Saee & Atharva as they begin their life together.",
  dates: "11 – 12 December 2027",
  muhuratNote: "Goraj Muhurat · Sunday, 12 Dec 2027 at 5:42 PM",
  targetISO: "2027-12-12T17:42:00+05:30",
  venue: "Sahyadri Heritage Wada",
  city: "Mulshi, Pune",
  address: "Paud–Mulshi Valley Road, Pune, Maharashtra 412108",
  checkInWindow: "Saturday, 11 Dec (9:30 AM) – Monday, 13 Dec (11:00 AM)",
  travelNote:
    "Chauffeur coaches are arranged from Pune Railway Station (45 mins) and Pune Airport (65 mins).",
  mapsUrl: "https://maps.google.com/?q=Mulshi+Pune+Maharashtra",
};

export const MARATHI_RITUALS: MarathiRitual[] = [
  {
    code: "01",
    marathiTitle: "केळवण व साखरपुडा",
    title: "Kelvan & Sakhar Puda",
    shortTitle: "Sakhar Puda",
    day: "Saturday, 11 Dec",
    time: "11:00 AM – 1:30 PM",
    location: "Tulsi Angan Courtyard",
    image: "/images/kelvan-halad.jpg",
    isoStart: "20271211T110000",
    isoEnd: "20271211T133000",
    description:
      "Sweet sugar cones (sakhar puda), traditional gift exchange, family Kelvan lunch, and blessings from elders.",
    attire: "Silk Kurta, Pastels, Ilkal or Cotton Silk Saree",
    swatches: [
      { name: "Halad", hex: "#D97118" },
      { name: "Silk Cream", hex: "#FBF4E4" },
      { name: "Leaf Green", hex: "#17543E" },
    ],
  },
  {
    code: "02",
    marathiTitle: "हळद समारंभ",
    title: "Halad Ceremony",
    shortTitle: "Halad",
    day: "Saturday, 11 Dec",
    time: "4:00 PM – 6:30 PM",
    location: "Teakwood Wada Verandah",
    image: "/images/kelvan-halad.jpg",
    isoStart: "20271211T160000",
    isoEnd: "20271211T183000",
    description:
      "Mango leaves (amba pan) dipped in cooling turmeric paste applied by loved ones amidst mogra garlands and folk songs.",
    attire: "Mustard Yellow, Bright Saffron & Ivory Cotton",
    swatches: [
      { name: "Turmeric", hex: "#E59819" },
      { name: "Marigold", hex: "#D97118" },
      { name: "Cotton Ivory", hex: "#FBF4E4" },
    ],
  },
  {
    code: "03",
    marathiTitle: "संगीत व उखाणे संध्या",
    title: "Sangeet & Dholki Sandhya",
    shortTitle: "Sangeet",
    day: "Saturday, 11 Dec",
    time: "7:30 PM Onwards",
    location: "Wada Amphitheatre Lawn",
    image: "/images/wada-hero.jpg",
    isoStart: "20271211T193000",
    isoEnd: "20271211T233000",
    description:
      "Family dances, playful Marathi Ukhane recitations, live dholki rhythms, and dinner under string lanterns.",
    attire: "Peacock Emerald, Kunkum Crimson & Festive Gold",
    swatches: [
      { name: "Paithani", hex: "#17543E" },
      { name: "Kunkum", hex: "#A6241C" },
      { name: "Zari Gold", hex: "#C68D28" },
    ],
  },
  {
    code: "04",
    marathiTitle: "सीमांत पूजन व गोरज मुहूर्त",
    title: "Seemant Poojan & Antarpat",
    shortTitle: "Muhurat",
    day: "Sunday, 12 Dec",
    time: "5:00 PM – 6:15 PM (Muhurat 5:42 PM)",
    location: "Banyan Mandap",
    image: "/images/antarpat-lagna.jpg",
    isoStart: "20271212T170000",
    isoEnd: "20271212T181500",
    description:
      "Warm welcome of the groom's family, Mangalashtak chants before the silk Antarpat drops at Goraj Muhurat, and Akshata shower.",
    attire: "Nauvari or Paithani Saree · Kurta-Dhoti & Pheta",
    swatches: [
      { name: "Sindoor", hex: "#A6241C" },
      { name: "Hirwa", hex: "#17543E" },
      { name: "Pheta Cream", hex: "#F6E4C4" },
    ],
  },
  {
    code: "05",
    marathiTitle: "सप्तपदी व लग्नाची पंगत",
    title: "Saptapadi & Lagnachi Pangat",
    shortTitle: "Pangat Feast",
    day: "Sunday, 12 Dec",
    time: "6:30 PM Pheras · 7:45 PM Feast",
    location: "Banyan Mandap & Pangat Hall",
    image: "/images/marathi-couple.jpg",
    isoStart: "20271212T183000",
    isoEnd: "20271212T230000",
    description:
      "Seven sacred vows around the holy fire followed by a seated traditional silver-thali Maharashtrian Pangat feast.",
    attire: "Traditional Indian Formalwear · Light shawl for evening breeze",
    swatches: [
      { name: "Zari", hex: "#C68D28" },
      { name: "Kunkum", hex: "#A6241C" },
      { name: "Paithani", hex: "#17543E" },
    ],
  },
];

export const PANGAT_MENU: PangatCourse[] = [
  {
    name: "Puran Poli & Katachi Amti",
    marathi: "पुरणपोळी व कटाची आमटी",
    detail: "Warm saffron-cardamom flatbreads served with spiced ghee and lentil broth.",
  },
  {
    name: "Masale Bhat & Batata Bhaji",
    marathi: "मसाले भात व बटाटा भाजी",
    detail: "Fragrant festive spiced rice topped with fresh coconut, cashews, and koriander.",
  },
  {
    name: "Kothimbir & Aluchi Vadi",
    marathi: "कोथिंबीर व अळूची वडी",
    detail: "Crisp sesame-spiced Maharashtrian savouries alongside cooling kakdi koshimbir.",
  },
  {
    name: "Kesar Amrakhand & Solkadhi",
    marathi: "केशर आम्रखंड व सोलकढी",
    detail: "Alphonso mango saffron shrikhand finished with kokum digestive nectar.",
  },
];

export const INITIAL_RSVPS: RsvpEntry[] = [
  {
    id: "m1",
    name: "Dr. Pradeep & Sunanda Joshi",
    attending: "yes",
    guests: 2,
    dietary: "Traditional Pure Veg",
    note: "Looking forward to hearing the Mangalashtak and blessing Saee & Atharva!",
  },
  {
    id: "m2",
    name: "Nikhil & Gauri Gokhale",
    attending: "yes",
    guests: 4,
    dietary: "Jain Meal",
    note: "Whole family arriving Saturday morning from Pune for Sakhar Puda.",
  },
];
