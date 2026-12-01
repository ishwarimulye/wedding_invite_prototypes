export interface BotanicalGathering {
  num: string;
  timeOfDay: string;
  title: string;
  day: string;
  time: string;
  spot: string;
  image: string;
  isoStart: string;
  isoEnd: string;
  summary: string;
  attire: string;
  signatureDrink: string;
}

export interface CoupleTriviaItem {
  id: string;
  question: string;
  options: string[];
  answerIdx: number;
  note: string;
}

export interface RsvpEntry {
  id: string;
  name: string;
  attending: "yes" | "no";
  guests: number;
  ferrySlot?: string;
  dietary?: string;
  blessing: string;
}

export const CONSERVATORY_INFO = {
  invocation: "|| श्री गणेशाय नमः || · With Family Blessings",
  brideFirst: "Saanj",
  brideFull: "Saanj Verma",
  brideRelation: "Daughter of Smt. Meera & Shri Vikramaditya Verma",
  brideHome: "Bengaluru",
  groomFirst: "Devansh",
  groomFull: "Devansh Rao",
  groomRelation: "Son of Smt. Kavita & Shri Raghavendra Rao",
  groomHome: "Hyderabad",
  letterIntro:
    "Four years of Sunday filter coffee, seaside walks, and shared bookshelves have brought us to this quiet coastal garden to begin forever.",
  dates: "22 – 23 January 2028",
  targetISO: "2028-01-23T16:45:00+05:30",
  venue: "The Banyan Botanical Glasshouse",
  city: "Alibaug, Maharashtra",
  address: "Sasawane Palm Road, Mandwa Coast, Alibaug 402201",
  stayWindow: "Fri, 21 Jan (3:00 PM) – Mon, 24 Jan (11:00 AM)",
  ferryNote:
    "Private speedboats & catamarans depart Gateway of India (Mumbai) to Mandwa Jetty every hour.",
  mapsUrl: "https://maps.google.com/?q=Mandwa+Jetty+Alibaug",
};

export const GATHERINGS: BotanicalGathering[] = [
  {
    num: "I",
    timeOfDay: "Saturday Morning",
    title: "Citrus Brunch & Floral Haldi",
    day: "22 Jan 2028",
    time: "10:30 AM – 1:30 PM",
    spot: "Palm Verandah",
    image: "/images/garden-brunch.jpg",
    isoStart: "20280122T103000",
    isoEnd: "20280122T133000",
    summary:
      "Sunlit turmeric blessings, jasmine flower showers, chilled coastal kokum spritzers, and an unhurried garden brunch.",
    attire: "Raw cottons, butter yellow, sage & white linen",
    signatureDrink: "Kokum & Mint Cooler · Iced Filter Kaapi",
  },
  {
    num: "II",
    timeOfDay: "Saturday Twilight",
    title: "Lantern Glasshouse Sangeet",
    day: "22 Jan 2028",
    time: "7:30 PM Onwards",
    spot: "Orchid Conservatory",
    image: "/images/glasshouse-hero.jpg",
    isoStart: "20280122T193000",
    isoEnd: "20280122T234500",
    summary:
      "Acoustic jazz-sufi ensembles, heartfelt toasts from loved ones, dancing under glass arches, and coastal supper.",
    attire: "Copper-rose silk, deep olive velvet & fluid cocktail sarees",
    signatureDrink: "Spiced Pineapple Rasam Shot · Rose Gin Spritz",
  },
  {
    num: "III",
    timeOfDay: "Sunday Sunset",
    title: "Seaside Pheras & Long-Table Feast",
    day: "23 Jan 2028",
    time: "4:45 PM Pheras · 8:00 PM Supper",
    spot: "Banyan Sea Lawn",
    image: "/images/coastal-couple.jpg",
    isoStart: "20280123T164500",
    isoEnd: "20280123T233000",
    summary:
      "Baraat by the palms, golden-hour Varmala facing the Arabian Sea, Vedic pheras, and candlelit family dinner.",
    attire: "Handloom Kanjeevaram, Chanderi, Ivory & Champagne Silk",
    signatureDrink: "Warm Saffron Badam Milk · Elderflower Tonic",
  },
];

export const COUPLE_TRIVIA: CoupleTriviaItem[] = [
  {
    id: "q1",
    question: "Where did Saanj & Devansh share their first rainy evening?",
    options: ["Cubbon Park Bookstore", "Gateway Ferry Pier", "Gokarna Cliffside"],
    answerIdx: 0,
    note: "They both reached for the same architecture monograph and ended up talking over two rounds of filter coffee.",
  },
  {
    id: "q2",
    question: "Who secretly planned a surprise picnic for the proposal?",
    options: ["Saanj (with help from her sister)", "Devansh (in Alibaug)", "Both at once!"],
    answerIdx: 1,
    note: "Devansh lugged a wicker basket and handwritten vows onto Sasawane beach right before sunset.",
  },
  {
    id: "q3",
    question: "Their Sunday morning ritual before wedding planning began?",
    options: ["10K Coastal Run", "Benne Dosa & Jazz Records", "Pottery Class"],
    answerIdx: 1,
    note: "Crisp Mysore butter masala dosa and vinyl records — non-negotiable every Sunday at 9 AM.",
  },
];

export const INITIAL_RSVPS: RsvpEntry[] = [
  {
    id: "b1",
    name: "Ananya & Sidharth Nair",
    attending: "yes",
    guests: 2,
    ferrySlot: "Fri 4:00 PM Jetty",
    dietary: "Pure Vegetarian",
    blessing: "Counting the days to celebrate by the palms in Alibaug!",
  },
  {
    id: "b2",
    name: "Priya & Karthik Hegde",
    attending: "yes",
    guests: 3,
    ferrySlot: "Sat 9:00 AM Ferry",
    dietary: "Coastal Veg & Vegan",
    blessing: "Sending immense love to both the Verma and Rao families.",
  },
];
