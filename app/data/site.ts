export interface ImageAsset {
  src: string
  alt: string
}

export interface HeroSlide extends ImageAsset {
  // Show the whole image instead of cropping it to fill the screen.
  contain?: boolean
}

export interface NavLink {
  label: string
  href: string
}

export interface RoomFreebie extends ImageAsset {
  name: string
  description: string
}

export interface Room {
  name: string
  description: string
  image: string
  // Extra photos shown in the room details view; the card cover is `image`.
  gallery: ImageAsset[]
  // Brief copy and skimmable inclusions shown only in the details view.
  summary: string
  inclusions: string[]
  freebies: RoomFreebie[]
  features: string[]
  price: string
}

export interface Amenity {
  name: string
  description: string
  icon: string
}

export interface GalleryImage {
  src: string
  alt: string
}

export interface Review {
  name: string
  source: string
  rating: number
  text: string
}

export interface DiningVenue {
  name: string
  description: string
  hours: string
}

export interface SocialLink {
  label: string
  url: string
}

// Free water activities included with each room stay.
const waterActivities: RoomFreebie[] = [
  {
    name: 'Kayak use',
    description:
      'Paddle out to the floating cottages and along the shoreline with a free kayak and life vests for the whole of your stay.',
    src: '/images/Rooms/kayak.png',
    alt: 'Guests paddling an orange and a green kayak on the water',
  },
  {
    name: 'Crystal kayak',
    description:
      'Take the transparent kayak over the clear shallows and see the reef below your feet — also free for guests of this room.',
    src: '/images/Rooms/crystal-kayak.png',
    alt: 'A guest relaxing in a clear kayak over turquoise shallows',
  },
  {
    name: 'Giant Paraw',
    description:
      'Cruise the bay on our outrigger boat and hop off at the floating cottages and snorkeling spots — free for guests of this room.',
    src: '/images/Rooms/boating.png',
    alt: 'Guests in life vests on an outrigger boat over clear turquoise water',
  },
]

// Same inclusions for the two native bamboo huts.
const hutInclusions: string[] = [
  'Good for 8–10 pax (free entrance for 10)',
  'Aircon room with CR & bath',
  'Balcony with table & chairs',
  'Kitchen with cookwares, gasul, and 2 mineral water',
  '10 towels provided',
  'Free use of griller and fridge',
  'Terrace as your own cottage',
  '₱1,000 reservation downpayment',
  '22 hours overnight, 2 PM to 12 noon',
]

export const site = {
  name: 'Glan Whitesand Beach Resort',
  tagline: '[Tagline — add later]',
  description:
    'Beachfront stays in Purok Seaside, Brgy. Kaptan, Glan, Sarangani. Plan your seaside getaway at Glan Whitesand Beach Resort.',

  // Full-screen slideshow behind the opening view, played in order.
  heroSlides: [
    {
      src: '/images/hero1.jpg',
      alt: 'Beachfront dining tables and parasols on the white sand at Glan Whitesand Beach Resort',
    },
    {
      src: '/images/hero2.jpg',
      alt: 'The resort shoreline below a forested limestone cliff',
    },
    {
      src: '/images/hero3.jpg',
      alt: 'Guests on a floating cottage over the clear turquoise water',
    },
    {
      src: '/images/hero4.jpg',
      alt: 'Two guests relaxing on the boat net over the water',
    },
    {
      src: '/images/hero5.jpg',
      alt: 'A couple paddling a clear kayak on the turquoise water',
    },
    {
      src: '/images/hero6.jpg',
      alt: 'A guest riding a clear kayak along the resort shoreline',
    },
    {
      src: '/images/gws-logo.png',
      alt: 'Glan Whitesand Beach Resort logo',
      contain: true,
    },
  ] as HeroSlide[],

  // Transparent wordmark used in the header over the photo.
  wordmark: {
    src: '/images/gws-wordmark.png',
    alt: 'Glan Whitesand Beach Resort',
  } as ImageAsset,

  // Same wordmark recoloured for the white sticky header.
  wordmarkOnLight: {
    src: '/images/gws-wordmark-dark.png',
    alt: 'Glan Whitesand Beach Resort',
  } as ImageAsset,

  address: 'Purok Seaside, Brgy. Kaptan, Glan, Sarangani',
  phones: ['0976-532-9933', '0962-840-5337'],
  email: '',

  // Third-party booking / messenger link (Pancake, Facebook, etc.). Leave empty until ready.
  bookingUrl: 'https://www.facebook.com/GlanWhitesandBeachResort',

  socials: [] as SocialLink[],

  // Google Maps embed URL. Leave empty to show the placeholder card instead.
  mapEmbedUrl: '',

  nav: [
    { label: 'Home', href: '#home' },
    { label: 'Rooms', href: '#rooms' },
    { label: 'Amenities', href: '#amenities' },
    { label: 'Dining', href: '#dining' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Map', href: '#map' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ] as NavLink[],

  rooms: [
    {
      name: 'Captain Louie',
      description:
        'A fan-shaped beachfront cabana for 10–12 guests with aircon, a private CR and bath, a kitchen, and a balcony.',
      image: '/images/Rooms/captain-louie2.png',
      gallery: [
        {
          src: '/images/Rooms/captain-louie.png',
          alt: 'Inside Captain Louie: wooden ribs, a painted sky ceiling, and two double-deck beds',
        },
      ],
      summary:
        'Our fan-shaped beachfront cabana, steps from the sand. Sleeps the whole group under a hand-painted sky ceiling, with a balcony, a kitchen you can cook in, and a terrace that doubles as your own cottage.',
      inclusions: [
        'Good for 10–12 pax (free entrance for 12)',
        'Aircon room with private CR & bath',
        'Balcony with table & chairs',
        'Two double-deck beds',
        'Kitchen with cookwares and gasul',
        'Free use of fridge and griller',
        'Two bottled mineral water',
        '12 towels provided',
        'Terrace as your own cottage',
        '22 hours overnight, 2 PM to 12 noon',
        '₱1,000 reservation downpayment',
      ],
      freebies: waterActivities,
      features: [],
      price: '₱12,000/night',
    },
    {
      name: 'Balay ni Lolo',
      description:
        'A rustic two-storey bamboo hut by the water, with an open balcony, a shaded lower deck, and space for the whole family.',
      image: '/images/Rooms/Balay-ni-lolo.png',
      gallery: [
        {
          src: '/images/Rooms/Balay-ni-lolo(2).png',
          alt: 'The warm-lit bamboo balcony and lower deck of Balay ni Lolo',
        },
      ],
      summary:
        'Our native bamboo hut, built the traditional way and set right by the beach. Upstairs is an open balcony with curtains and string lights for slow evenings; downstairs is a shaded deck and dining space with its own view of the water.',
      inclusions: hutInclusions,
      freebies: waterActivities,
      features: [],
      price: '₱7,000/night',
    },
    {
      name: 'Balay ni Lola',
      description:
        'A thatched bamboo hut on the sand with a long covered balcony, a stone base, and the beach just past the railing.',
      image: '/images/Rooms/balay-ni-lola.png',
      gallery: [
        {
          src: '/images/Rooms/Balay-ni-lolo(2).png',
          alt: 'The warm-lit bamboo balcony and lower deck of the native hut',
        },
      ],
      summary:
        'Our second native hut, a few steps from the shoreline. A long balcony runs the length of the hut with seats looking straight out to the water, and the stone-walled ground floor keeps the rooms cool through the afternoon.',
      inclusions: hutInclusions,
      freebies: waterActivities,
      features: [],
      price: '₱7,000/night',
    },
  ] as Room[],

  amenities: [
    {
      name: 'Dining',
      description: '[Add amenity description]',
      icon: 'dining',
    },
    {
      name: 'Free parking',
      description: '[Add amenity description]',
      icon: 'parking',
    },
    {
      name: 'Air conditioning',
      description: '[Add amenity description]',
      icon: 'snowflake',
    },
    {
      name: 'Beachfront access',
      description: '[Add amenity description]',
      icon: 'beach',
    },
  ] as Amenity[],

  dining: [
    {
      name: 'Venue 1 — add name',
      description: '[Add a short description of this dining option.]',
      hours: '[Opening hours]',
    },
    {
      name: 'Venue 2 — add name',
      description: '[Add a short description of this dining option.]',
      hours: '[Opening hours]',
    },
    {
      name: 'Venue 3 — add name',
      description: '[Add a short description of this dining option.]',
      hours: '[Opening hours]',
    },
  ] as DiningVenue[],

  gallery: [
    { src: '', alt: 'Photo 1 placeholder' },
    { src: '', alt: 'Photo 2 placeholder' },
    { src: '', alt: 'Photo 3 placeholder' },
    { src: '', alt: 'Photo 4 placeholder' },
    { src: '', alt: 'Photo 5 placeholder' },
    { src: '', alt: 'Photo 6 placeholder' },
  ] as GalleryImage[],

  reviews: [
    {
      name: 'Guest name',
      source: 'Source placeholder',
      rating: 5,
      text: '[Add guest review here.]',
    },
    {
      name: 'Guest name',
      source: 'Source placeholder',
      rating: 5,
      text: '[Add guest review here.]',
    },
    {
      name: 'Guest name',
      source: 'Source placeholder',
      rating: 5,
      text: '[Add guest review here.]',
    },
  ] as Review[],
}

export type Site = typeof site
