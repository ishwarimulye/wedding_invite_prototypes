export interface StorybookEvent {
  id: string;
  title: string;
  marathiTag: string;
  dateLabel: string;
  timeLabel: string;
  venueArea: string;
  accentColor: string;
  motif: "halad" | "mehendi" | "muhurtham" | "feast";
  startIso: string;
  endIso: string;
}

export interface StorybookBlessing {
  id: string;
  name: string;
  relation: string;
  attending: "yes" | "no";
  guests: number;
  blessing: string;
  createdAt: string;
}

export const STORYBOOK_COUPLE = {
  groom: "Aarav",
  groomFull: "Aarav Prakash Deshmukh",
  groomParents: "Smt. Sunanda & Shri Prakash Deshmukh",
  bride: "Swanandi",
  brideFull: "Swanandi Milind Kulkarni",
  brideParents: "Smt. Ashwini & Shri Milind Kulkarni",
  families: "Deshmukh & Kulkarni",
  dateShort: "14 · 02 · 2027",
  dateLong: "Sunday, 14 February 2027",
  timeLong: "10:27 AM · Abhijit Muhurtham",
  muhurthamIso: "2027-02-14T10:27:00+05:30",
  city: "Pune",
  venueName: "Sahyadri Heritage Lawns",
  venueCity: "Kothrud, Pune · Maharashtra",
  venueNote: "Join us amid marigolds, dhol-shehnai melodies, and the warm glow of diyas & fairy lights.",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kothrud+Pune+Maharashtra",
  quote: "“As two families become one, we invite you to witness the sacred Saptapadi vows that begin our forever.”",
};

export const STORYBOOK_EVENTS: StorybookEvent[] = [
  {
    id: "halad-devkarya",
    title: "Halad & Devkarya",
    marathiTag: "हळद समारंभ",
    dateLabel: "Saturday, 13 February 2027",
    timeLabel: "10:30 AM Onwards",
    venueArea: "Mango-Grove Courtyard",
    accentColor: "#D97706",
    motif: "halad",
    startIso: "20270213T050000Z",
    endIso: "20270213T083000Z",
  },
  {
    id: "mehendi-sangeet",
    title: "Mehendi & Sangeet",
    marathiTag: "मेहंदी व संगीत संध्या",
    dateLabel: "Saturday, 13 February 2027",
    timeLabel: "6:30 PM Onwards",
    venueArea: "Banyan Fairy-Light Lawns",
    accentColor: "#15803D",
    motif: "mehendi",
    startIso: "20270213T130000Z",
    endIso: "20270213T173000Z",
  },
  {
    id: "shubh-muhurtham",
    title: "Antarpat & Vivah",
    marathiTag: "अंतरपाट व सप्तपदी",
    dateLabel: "Sunday, 14 February 2027",
    timeLabel: "10:27 AM · Subha Muhurtham",
    venueArea: "Sandstone Mandapam",
    accentColor: "#9F1239",
    motif: "muhurtham",
    startIso: "20270214T033000Z",
    endIso: "20270214T070000Z",
  },
  {
    id: "pangat-reception",
    title: "Kalyana Pangat & Feast",
    marathiTag: "स्नेहभोजन व आशीर्वाद",
    dateLabel: "Sunday, 14 February 2027",
    timeLabel: "1:00 PM Onwards",
    venueArea: "Courtyard Pavilion",
    accentColor: "#C2410C",
    motif: "feast",
    startIso: "20270214T073000Z",
    endIso: "20270214T113000Z",
  },
];

export const INITIAL_STORYBOOK_BLESSINGS: StorybookBlessing[] = [
  {
    id: "sb-1",
    name: "Kaka & Kaki Deshmukh",
    relation: "Pune Family",
    attending: "yes",
    guests: 4,
    blessing:
      "Shubh Mangal! May Lord Ganesha shower Aarav & Swanandi with endless laughter, warmth, and lifelong togetherness.",
    createdAt: "29 Nov 2026",
  },
  {
    id: "sb-2",
    name: "Pranav & Mugdha Joshi",
    relation: "Friends · Nashik",
    attending: "yes",
    guests: 2,
    blessing:
      "Bringing our brightest yellow kurtas and green Paithanis! Cannot wait for Halad and the Antarpat reveal.",
    createdAt: "01 Dec 2026",
  },
];
