export interface CeremonyChapter {
  id: string;
  code: string;
  dayLabel: string;
  dateLabel: string;
  isoStart: string;
  isoEnd: string;
  title: string;
  sanskritSub: string;
  time: string;
  venue: string;
  attire: string;
  themeMood: "emerald" | "marigold" | "crimson" | "champagne";
  image: string;
  imageAlt: string;
  accentImage?: string;
  poeticLine: string;
  description: string;
  rituals: string[];
}

export interface StorySpread {
  chapter: string;
  year: string;
  title: string;
  place: string;
  narrative: string;
  quote: string;
  image: string;
  imageAlt: string;
}

export interface GalleryPiece {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  category: "The Couple" | "Palace Architecture" | "Sacred Details";
  aspect: "wide" | "tall" | "square";
}

export interface RsvpBlessing {
  id: string;
  name: string;
  side: "Bride · Singhania" | "Groom · Rathore" | "Dear Friends";
  attending: "yes" | "no";
  guests: number;
  ceremonies: string[];
  message: string;
  createdAt: string;
}

export const ROYAL_WEDDING = {
  brand: "Aayeji",
  monogram: "A & R",
  bride: {
    firstName: "Aarohi",
    fullName: "Aarohi Singhania",
    lineage: "Daughter of Maharani Devika & Kunwar Vikramaditya Singhania",
    city: "Jaipur, Rajasthan",
    portraitNote:
      "Raised amidst Jaipur's rose-tinted courtyards, classical sitar mornings, and heirloom zardozi ateliers, Aarohi brings quiet grace and luminous warmth to every room.",
  },
  groom: {
    firstName: "Raghav",
    fullName: "Raghav Rathore",
    lineage: "Son of Rani Padmavati & Maharaj Suryapratap Rathore",
    city: "Jodhpur, Rajasthan",
    portraitNote:
      "Architect, horologist, and devoted admirer of Mewari sandstone craft, Raghav carries old-world chivalry wrapped in gentle humor and unwavering devotion.",
  },
  dateHeadline: "19 – 21 February 2027",
  city: "Udaipur, Rajasthan",
  venueTitle: "Jagmandir Island & Zenana Mahal",
  venueSubtitle: "City Palace Precinct, Lake Pichola, Udaipur",
  venueAddress: "City Palace Complex, Lake Pichola, Udaipur, Rajasthan 313001",
  mapsUrl: "https://maps.google.com/?q=Jagmandir+Island+Palace+Udaipur",
  vivahTargetISO: "2027-02-21T19:30:00+05:30",
  hashtag: "#AarohiKiRaghav",
  invocation: "ॐ श्री गणेशाय नमः",
  welcomeVerse:
    "Across tranquil waters where marble domes catch the amber dusk, two ancestral houses unite in sacred fire, rose petals, and timeless song.",
};

export const STORY_SPREADS: StorySpread[] = [
  {
    chapter: "Chapter I",
    year: "Monsoon, 2023",
    title: "Behind the Painted Doors of Amer",
    place: "Jaipur Heritage Archive",
    narrative:
      "A sudden July downpour trapped two strangers beneath a carved Mughal doorway—one restoring centuries-old miniature manuscripts, the other sketching sandstone jaalis. Over cardamom kahwa in brass cups, four hours dissolved like mist.",
    quote: "Some meetings feel less like chance and more like memory.",
    image: "/images/royal-wedding/palace-floral-doors.webp",
    imageAlt: "Carved crimson palace doors framed by hand-painted floral frescoes and a peacock",
  },
  {
    chapter: "Chapter II",
    year: "Sharad Purnima, 2025",
    title: "A Kneeling Vow Beneath Golden Domes",
    place: "Sheesh Mahal Courtyard",
    narrative:
      "As twilight settled in sapphire over the palace arches and rose petals drifted through lantern light, Raghav knelt with his grandmother's heirloom polki ring—asking not merely for a hand, but for a shared sanctuary.",
    quote: "In a hall of a thousand mirrors, I saw only your smile.",
    image: "/images/royal-wedding/palace-hall-proposal.webp",
    imageAlt: "Groom kneeling in gold embroidered sherwani holding the bride's hand in an illuminated palace hall",
  },
  {
    chapter: "Chapter III",
    year: "Winter, 2027",
    title: "Overlooking the Waters of Pichola",
    place: "Udaipur, City of Lakes",
    narrative:
      "Now our families gather where white marble palaces float upon mirror-still water. Guided by Vedic chants, shehnai, and the warmth of everyone we cherish, our new chapter dawns.",
    quote: "Two rivers meeting in one quiet lake.",
    image: "/images/royal-wedding/couple-lake-balcony.webp",
    imageAlt: "Bride and groom in crimson and ivory couture gazing toward each other by the lake palace",
  },
];

export const CEREMONY_CHAPTERS: CeremonyChapter[] = [
  {
    id: "mehendi",
    code: "01",
    dayLabel: "Day One • Afternoon",
    dateLabel: "Friday, 19 Feb 2027",
    isoStart: "20270219T133000",
    isoEnd: "20270219T173000",
    title: "Mehendi Bagh-e-Bahar",
    sanskritSub: "मेहंदी उत्सव · Garden of Blossoms",
    time: "1:30 PM – 5:30 PM",
    venue: "Champa Bagh Rose Pavilion",
    attire: "Peacock Emerald, Dusty Rose & Handloom Organza",
    themeMood: "emerald",
    image: "/images/royal-wedding/mandap-garden-blush.webp",
    imageAlt: "Ivory draped garden pavilion crowned with blush peonies and crimson roses",
    accentImage: "/images/royal-wedding/peacock-peonies.webp",
    poeticLine: "Henna-stained palms, folk ballads, and rosewater breezes.",
    description:
      "Beneath ivory silks and cascading blush peonies, master artisans from Sojat trace intricate bridal paisleys while Manganiyar musicians fill the garden with desert ballads and chilled kesar thandai.",
    rituals: ["Sojat Artisanal Henna", "Lac Bangle Bar", "Manganiyar Folk Ensemble"],
  },
  {
    id: "haldi",
    code: "02",
    dayLabel: "Day Two • Morning",
    dateLabel: "Saturday, 20 Feb 2027",
    isoStart: "20270220T100000",
    isoEnd: "20270220T133000",
    title: "Haldi & Phoolon Ki Holi",
    sanskritSub: "हरिद्रा लेपन · Sunlit Marigold Blessing",
    time: "10:00 AM – 1:30 PM",
    venue: "Sunlit Jharokha Terrace",
    attire: "Ivory Chikankari, Marigold Ochre & Sandstone",
    themeMood: "marigold",
    image: "/images/royal-wedding/brass-urlis-diyas.webp",
    imageAlt: "Hammered brass urli bowls filled with crimson rose petals and glowing diyas beside sandstone jaali",
    accentImage: "/images/royal-wedding/lotus-pond-dusk.webp",
    poeticLine: "Turmeric glow, showers of jasmine, and echoing dholak.",
    description:
      "Elders anoint Aarohi and Raghav with fragrant sandalwood, saffron, and wild turmeric beside hammered brass urlis brimming with rose petals, culminating in a joyous shower of mogra and marigold.",
    rituals: ["Chandan & Haldi Ubtan", "Brass Urli Floral Shower", "Mewari Royal Brunch"],
  },
  {
    id: "sangeet",
    code: "03",
    dayLabel: "Day Two • Twilight",
    dateLabel: "Saturday, 20 Feb 2027",
    isoStart: "20270220T193000",
    isoEnd: "20270220T234500",
    title: "Rangmahal Sangeet Mehfil",
    sanskritSub: "संगीत संध्या · Lanterns & Symphony",
    time: "7:30 PM Onwards",
    venue: "Darbar-e-Khas Courtyard",
    attire: "Deep Crimson Velvet, Antique Gold & Midnight Indigo",
    themeMood: "crimson",
    image: "/images/royal-wedding/hero-jharokha-sunset.webp",
    imageAlt: "Carved sandstone palace pavilion with crimson velvet curtains and hanging brass lanterns at sunset",
    accentImage: "/images/royal-wedding/brass-lanterns-velvet.webp",
    poeticLine: "A thousand brass lanterns reflected across candlelit marble.",
    description:
      "Velvet drapes part to reveal an evening of classical Kathak, family performances, and Sufi strings beneath swaying brass lanterns overlooking the illuminated domes of Udaipur.",
    rituals: ["Royal Torchlight Welcome", "Sufi & Classical Fusion", "Midnight Dastarkhwan"],
  },
  {
    id: "vivah",
    code: "04",
    dayLabel: "Day Three • Dusk to Stars",
    dateLabel: "Sunday, 21 Feb 2027",
    isoStart: "20270221T173000",
    isoEnd: "20270221T233000",
    title: "Baraat & Shubh Vivah",
    sanskritSub: "शुभ विवाह एवं सप्तपदी · Sacred Union",
    time: "5:30 PM Baraat • 7:30 PM Pheras",
    venue: "Jagmandir Lotus Island Mandap",
    attire: "Regal Bridal Crimson, Ivory Sherwani & Heritage Zardozi",
    themeMood: "champagne",
    image: "/images/royal-wedding/mandap-courtyard-crimson.webp",
    imageAlt: "Lakeside sandstone wedding mandap draped in ivory and crimson silks topped with red and white blooms",
    accentImage: "/images/royal-wedding/royal-elephant-procession.webp",
    poeticLine: "Sacred fire, seven eternal vows, and blessings across the lake.",
    description:
      "As royal elephants herald the Baraat across the causeway, Aarohi and Raghav exchange varmalas beneath carved stone pillars before taking seven sacred vows around the agni under a canopy of winter stars.",
    rituals: ["Shahi Baraat & Shehnai", "Sunset Varmala by the Lake", "Vedic Saptapadi & Ashirwad"],
  },
];

export const VENUE_PRECINCTS = [
  {
    id: "arrival",
    label: "Badi Pal Jetty",
    heading: "Royal Lake Arrival",
    detail:
      "Guests staying across Lake Pichola arrive via private shikara and Heritage Palace boats departing Badi Pal Jetty every fifteen minutes, welcomed with rosewater mist and shehnai.",
    timing: "Shuttles begin 45 min prior to each ceremony",
  },
  {
    id: "sanctuary",
    label: "Zenana & Courtyard",
    heading: "Carved Sandstone Sanctuaries",
    detail:
      "From sunlit bougainvillea terraces for afternoon rituals to the candlelit Zenana Mahal for evening feasts, every precinct is wheelchair-accessible and heated with brass sigris after dusk.",
    timing: "February evenings: 13°C – 16°C (shawls provided)",
  },
  {
    id: "hospitality",
    label: "Aayeji Concierge",
    heading: "Bespoke Guest Care",
    detail:
      "Our dedicated Aayeji palace concierge arranges Maharana Pratap Airport (UDR) chauffeur transfers, heritage suite check-in, and saree/safa draping specialists in your wing.",
    timing: "24-hour Palace Desk • +91 294 252 8000",
  },
];

export const GALLERY_PIECES: GalleryPiece[] = [
  {
    id: "g1",
    src: "/images/royal-wedding/palace-grand-portal.webp",
    title: "The Rose-Strewn Darwaza",
    subtitle: "Velvet curtains, brass lanterns & carved palace arrival",
    category: "Palace Architecture",
    aspect: "wide",
  },
  {
    id: "g2",
    src: "/images/royal-wedding/couple-portrait-closeup.webp",
    title: "Aarohi & Raghav",
    subtitle: "Chikankari sherwani & crimson zardozi at golden hour",
    category: "The Couple",
    aspect: "square",
  },
  {
    id: "g3",
    src: "/images/royal-wedding/peacock-pavilion-couple.webp",
    title: "The Gilded Peacock Pavilion",
    subtitle: "Emerald & crimson drapery framing our vows",
    category: "The Couple",
    aspect: "wide",
  },
  {
    id: "g4",
    src: "/images/royal-wedding/lake-palace-twilight.webp",
    title: "Diyas on Lake Pichola",
    subtitle: "Golden reflections across tranquil palace waters",
    category: "Palace Architecture",
    aspect: "wide",
  },
  {
    id: "g5",
    src: "/images/royal-wedding/royal-elephant-procession.webp",
    title: "Shahi Gajendra",
    subtitle: "Hand-painted ceremonial Baraat herald",
    category: "Sacred Details",
    aspect: "square",
  },
  {
    id: "g6",
    src: "/images/royal-wedding/crimson-gold-brocade.webp",
    title: "Banarasi Kinkhwab Silk",
    subtitle: "Woven crimson and antique zari heritage",
    category: "Sacred Details",
    aspect: "square",
  },
  {
    id: "g7",
    src: "/images/royal-wedding/lake-archway-sunset.webp",
    title: "Jharokha Over the Lake",
    subtitle: "Bougainvillea framing the white marble island",
    category: "Palace Architecture",
    aspect: "wide",
  },
  {
    id: "g8",
    src: "/images/royal-wedding/peacock-balustrade.webp",
    title: "Mayura on Sandstone",
    subtitle: "Royal sentinel of the Mewar terraces",
    category: "Sacred Details",
    aspect: "tall",
  },
];

export const INITIAL_BLESSINGS: RsvpBlessing[] = [
  {
    id: "b1",
    name: "Maharajkumari Gayatri & Rajveer Baisa",
    side: "Bride · Singhania",
    attending: "yes",
    guests: 3,
    ceremonies: ["Mehendi Bagh-e-Bahar", "Haldi & Phoolon Ki Holi", "Rangmahal Sangeet Mehfil", "Baraat & Shubh Vivah"],
    message: "May the sacred flames of Jagmandir bless your union with lifelong grace and joy.",
    createdAt: "2026-12-02T14:20:00Z",
  },
  {
    id: "b2",
    name: "Dr. Vikram & Meenakshi Joshi",
    side: "Groom · Rathore",
    attending: "yes",
    guests: 2,
    ceremonies: ["Rangmahal Sangeet Mehfil", "Baraat & Shubh Vivah"],
    message: "Sada suhagan raho! Counting the sunsets until we board the shikara across Pichola.",
    createdAt: "2026-12-03T09:45:00Z",
  },
  {
    id: "b3",
    name: "Kabir, Tara & the Studio Collective",
    side: "Dear Friends",
    attending: "yes",
    guests: 4,
    ceremonies: ["Mehendi Bagh-e-Bahar", "Rangmahal Sangeet Mehfil", "Baraat & Shubh Vivah"],
    message: "Our Sangeet choreography is ready and our sherwanis are steamed—see you in Udaipur!",
    createdAt: "2026-12-04T11:10:00Z",
  },
];
