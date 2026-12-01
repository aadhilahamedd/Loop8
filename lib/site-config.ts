export interface ContactConfig {
  /** Replace with actual street address when ready. Leave null if not yet configured. */
  address: string | null;
  /** Replace with actual phone number (e.g. "+91 98765 43210"). Leave null if not yet configured. */
  phoneDisplay: string | null;
  /** Digits only with country code for WhatsApp (e.g. "919876543210"). WhatsApp CTA/booking opens ONLY when set. */
  whatsappNumber: string | null;
  /** Replace with actual Google Maps URL when ready. */
  googleMapsUrl: string | null;
  /** Replace with actual Instagram handle/URL when ready. */
  instagramHandle: string | null;
  instagramUrl: string | null;
  /** Optional opening hours display */
  hours: string | null;
}

export type BookingGameKey = "pool" | "ps5";

export interface BookingCategoryConfig {
  key: BookingGameKey;
  label: string;
  shortLabel: string;
  pricePerHour: number;
  currency: string;
  units: readonly string[];
  unitLabel: string;
}

export interface Ps5PlayerTier {
  players: number;
  label: string;
  pricePerHour: number;
}

export interface BookingSettingsConfig {
  /**
   * Shop IANA timezone (e.g. "Asia/Kolkata").
   * Used for all date & slot calculations — independent of visitor browser timezone.
   */
  timezone: string;
  /** Human-readable timezone label */
  timezoneLabel: string;
  /**
   * Shop opening hour in 24h format (0–23).
   * NOTE: Needs confirmation with club management before final launch.
   */
  openingHour: number;
  /**
   * Shop closing hour in 24h format (1–24).
   * Last bookable 1-hour slot starts at (closingHour - durationHours).
   * NOTE: Needs confirmation with club management before final launch.
   */
  closingHour: number;
  /** Set to true once actual club operating hours are confirmed. */
  hoursConfirmed: boolean;
  /** Fixed booking duration in hours */
  durationHours: number;
  /** Maximum days in advance a customer can request a booking */
  maxAdvanceDays: number;
  /** Per-player hourly pricing for PS5 multiplayer/team play */
  ps5PlayerTiers: readonly Ps5PlayerTier[];
  categories: Record<BookingGameKey, BookingCategoryConfig>;
}

export interface TableGameSlide {
  id: string;
  index: string;
  name: string;
  category: string;
  description: string;
  image: string;
  alt: string;
}

export interface MenuCategoryItem {
  id: string;
  index: string;
  /** Editable category title — e.g. Coffee can be updated to "Mition Coffee" or preferred name */
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  /** Set true when available now; false displays a "Coming Soon" badge */
  available: boolean;
}

export const SITE_CONFIG = {
  brandName: "LOOP 8",
  tagline: "YOUR GAME. YOUR LOOP.",
  footerStatement: ["GOOD GAMES.", "GREAT COMPANY.", "ALWAYS LOOP 8."],
  navLinks: [
    { label: "Experiences", href: "#experiences" },
    { label: "Table Games", href: "#table-games" },
    { label: "Workspace", href: "#workspace" },
    { label: "Snacks & Drinks", href: "#snacks-drinks" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  experiences: {
    pool: {
      index: "01",
      category: "8-BALL POOL",
      title: "THE POOL CLUB",
      description: "Take your shot. Own the table. Make every game count.",
      details: [
        "2 premium 8-ball pool tables",
        "A comfortable space for casual games and friendly competition",
      ],
      cta: "BOOK A TABLE",
      image: "/images/exp-pool.jpg",
    },
    ps5: {
      index: "02",
      category: "PS5 GAMING",
      title: "CONSOLE ARENA",
      description: "Plug in. Lock in. Play your favourite games.",
      details: [
        "2 PS5 gaming setups",
        "Comfortable gaming seats",
        "Multiplayer and competitive gaming experience",
      ],
      games: [
        { name: "GTA 6", tag: "OPEN WORLD" },
        { name: "FIFA", tag: "FOOTBALL" },
        { name: "Uncharted", tag: "ADVENTURE" },
        { name: "PES Football", tag: "VERSUS" },
      ],
      cta: "BOOK A CONSOLE",
      image: "/images/exp-ps5.jpg",
    },
    table: {
      index: "03",
      category: "TABLE GAMES",
      title: "THE SOCIAL TABLE",
      description: "Good games. Better company. Endless rematches.",
      cta: "VISIT LOOP 8",
      slides: [
        {
          id: "chess",
          index: "01",
          name: "Chess",
          category: "STRATEGY",
          description: "Quiet focus, calculated openings, and classic endgame duels.",
          image: "/images/game-chess.jpg",
          alt: "Matte black and brass chess pieces on a dark walnut board at LOOP 8",
        },
        {
          id: "ludo",
          index: "02",
          name: "Ludo",
          category: "CLASSIC BOARD",
          description: "Roll the dice, chase the home stretch, and spark instant rivalries.",
          image: "/images/game-ludo.jpg",
          alt: "Dark wood Ludo board game with minimalist pawns and dice at LOOP 8",
        },
        {
          id: "rummy",
          index: "03",
          name: "Rummy",
          category: "CARD GAME",
          description: "Sharp sets, pure sequences, and timeless table-side banter.",
          image: "/images/game-rummy.jpg",
          alt: "Playing cards fanned for Rummy on dark emerald felt and walnut table",
        },
        {
          id: "uno",
          index: "04",
          name: "UNO Card",
          category: "FAST PLAY",
          description: "Quick rounds, bold reverses, and unforgettable Draw-Four moments.",
          image: "/images/game-uno.svg",
          alt: "Colorful UNO card deck fanned on a dark walnut lounge table",
        },
        {
          id: "monopoly",
          index: "05",
          name: "Monopoly",
          category: "BOARD CLASSIC",
          description: "Build your streak, strike deals, and settle in for long sessions.",
          image: "/images/game-monopoly.svg",
          alt: "Property board game with tokens, miniature houses, and dice on dark wood",
        },
      ] as TableGameSlide[],
    },
  },
  booking: {
    timezone: "Asia/Kolkata",
    timezoneLabel: "IST",
    openingHour: 10, // Editable: 10:00 AM (confirm with shop)
    closingHour: 23, // Editable: 11:00 PM (confirm with shop)
    hoursConfirmed: false,
    durationHours: 1,
    maxAdvanceDays: 14,
    ps5PlayerTiers: [
      { players: 1, label: "1 Player", pricePerHour: 150 },
      { players: 2, label: "2 Players", pricePerHour: 200 },
      { players: 3, label: "3 Players", pricePerHour: 300 },
      { players: 4, label: "4 Players", pricePerHour: 300 },
    ],
    categories: {
      pool: {
        key: "pool",
        label: "8 Ball Pool",
        shortLabel: "8-Ball Pool",
        pricePerHour: 250,
        currency: "₹",
        units: ["Table 1", "Table 2"],
        unitLabel: "Select Table",
      },
      ps5: {
        key: "ps5",
        label: "PS5 Gaming",
        shortLabel: "PS5",
        pricePerHour: 150,
        currency: "₹",
        units: ["Console 1", "Console 2"],
        unitLabel: "Select Console",
      },
    },
  } as BookingSettingsConfig,
  snacksAndDrinks: {
    label: "CAFÉ & REFRESHMENTS",
    heading: ["TAKE A BREAK.", "GRAB A SIP."],
    description: "Every great game deserves a little refreshment.",
    /**
     * Menu categories are centralized and editable here.
     * Note: Update the "Coffee" title here if you'd like to display the exact specialty coffee name (e.g. Mition Coffee).
     */
    categories: [
      {
        id: "snacks",
        index: "01",
        title: "Snacks",
        subtitle: "LAY'S & LIGHT BITES",
        image: "/images/menu-snacks-lays-clean.jpg",
        alt: "Crispy Lay's potato chips served in a dark lounge bowl on a walnut table",
        available: true,
      },
      {
        id: "coffee",
        index: "02",
        title: "Coffee",
        subtitle: "HOT BREW",
        image: "/images/menu-coffee.jpg",
        alt: "Freshly brewed coffee in a matte charcoal cup on a dark slate table",
        available: false,
      },
      {
        id: "fresh-juice",
        index: "03",
        title: "Fresh Juice",
        subtitle: "FRESHLY PRESSED",
        image: "/images/menu-juice.jpg",
        alt: "Freshly pressed juice in a minimalist crystal glass on dark slate",
        available: false,
      },
      {
        id: "mojito",
        index: "04",
        title: "Mojito",
        subtitle: "CRISP & COOL",
        image: "/images/menu-mojito.jpg",
        alt: "Fresh mint and lime mojito with crushed ice in a tall glass",
        available: false,
      },
      {
        id: "cold-drinks",
        index: "05",
        title: "Cold Drinks",
        subtitle: "CHILLED SERVE",
        image: "/images/menu-cold-drinks-real.jpg",
        alt: "Chilled sparkling cold drink over crystal ice with condensation on a dark walnut table",
        available: false,
      },
    ] as MenuCategoryItem[],
  },
  workspace: {
    label: "FOCUS & UNWIND",
    heading: ["PLAY WHEN YOU WANT.", "WORK WHEN YOU NEED."],
    description:
      "Need a change of scenery? Bring your laptop, settle in, and enjoy a comfortable space to focus between games.",
    highlights: [
      {
        title: "Dedicated Working Space",
        detail: "A calm corner designed for uninterrupted sessions.",
      },
      {
        title: "Laptop-Friendly Seating",
        detail: "Comfortable desks and chairs built for settling in.",
      },
      {
        title: "Relaxed Environment",
        detail: "Low-key ambiance that balances focus with club energy.",
      },
      {
        title: "Casual Work & Study",
        detail: "Ideal for solo deep work, reading, or quick catch-ups.",
      },
    ],
    cta: "MAKE YOURSELF AT HOME",
    image: "/images/workspace.jpg",
  },
  about: {
    label: "THE CLUB",
    heading: "MORE THAN A GAME.",
    body: "LOOP 8 is a place built around good games, great company, and the simple joy of taking a break. From a competitive pool match to a late-night console session or a relaxed board game, every visit is an opportunity to connect, unwind, and make memories.",
    highlights: [
      { value: "02", label: "Pool Tables" },
      { value: "02", label: "PS5 Setups" },
      { value: "05", label: "Table Games" },
      { value: "01", label: "Laptop-Friendly Space" },
    ],
    image: "/images/about-lounge.jpg",
  },
  /**
   * Centralized contact configuration.
   * Populate these fields with real club details before launch.
   * Note: WhatsApp booking & contact CTAs open WhatsApp ONLY once `whatsappNumber` is configured with a real number.
   */
  contact: {
    address: null,
    phoneDisplay: null,
    whatsappNumber: null,
    googleMapsUrl: null,
    instagramHandle: null,
    instagramUrl: null,
    hours: null,
  } as ContactConfig,
} as const;
