// Mock data for CreatorConnect landing page

export const NAV_LINKS = [
  { label: 'HOW IT WORKS', href: '#how' },
  { label: 'FOR CREATORS', href: '#creators' },
  { label: 'FOR BRANDS', href: '#brands' },
  { label: 'PRICING', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO = {
  eyebrow: 'HELLO, I AM',
  eyebrowNote: 'Riding the\nCollab Wave',
  titleTop: 'CREATOR',
  titleBottom: 'CONNECT',
  subtitle:
    'We bring creators and brands together, so you can focus on the story worth telling.',
  cta: 'FIND A COLLAB',
};

export const CONTENT_CARDS = [
  {
    id: 1,
    tag: 'Cafe Collab',
    caption: 'How a small cafe reached 40k plates',
    color: '#EC341C',
    img: 'https://images.pexels.com/photos/15835563/pexels-photo-15835563.jpeg',
  },
  {
    id: 2,
    tag: 'Brand Story',
    caption: 'The power of putting a face to a product',
    color: '#B4ACF4',
    img: 'https://images.unsplash.com/photo-1673767297241-f072cfefa0cd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHw0fHxjb250ZW50JTIwY3JlYXRvciUyMGxpZmVzdHlsZXxlbnwwfHx8fDE3ODYwMTk5MTR8MA&ixlib=rb-4.1.0&q=85',
  },
  {
    id: 3,
    tag: 'MSME Growth',
    caption: 'From 200 followers to a Diwali sell-out',
    color: '#AD7154',
    img: 'https://images.pexels.com/photos/8955822/pexels-photo-8955822.jpeg',
  },
  {
    id: 4,
    tag: 'Creator Diary',
    caption: 'Where do you think we got our name from?',
    color: '#9395CE',
    img: 'https://images.unsplash.com/photo-1673767298248-b128f17f89af?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwzfHxjb250ZW50JTIwY3JlYXRvciUyMGxpZmVzdHlsZXxlbnwwfHx8fDE3ODYwMTk5MTR8MA&ixlib=rb-4.1.0&q=85',
  },
];

export const MARQUEE = [
  'No generic pitches',
  'Tailor-made collabs',
  'Paid on delivery',
  'Quick turnaround',
  'No hefty contracts',
  'Real ROI',
  'Verified creators',
  'Trusted brands',
];

export const SPLIT_BOARDS = {
  countdown: '5, 4, 3, 2, 1',
  heading: "That's how quick a collab lands in your inbox!",
  body:
    "Take control of your growth. You choose the vibe, the creator, and the campaign. Whether you run a neighbourhood cafe or a fast-growing D2C brand, we match you with creators who actually get it.",
  cta: 'BROWSE CREATORS',
  brandsTitle: 'BUSINESS OWNERS',
  brandsItems: [
    'Launching a new menu',
    'Prepping for a festive push',
    'Kickstarting a fresh brand',
    'Bored of your current feed',
    'Too busy to shoot content',
    'Promoting an upcoming event',
    'Riding a trending moment',
  ],
  creatorsTitle: 'CONTENT CREATORS',
  creatorsItems: [
    'Building a paid portfolio',
    'Pitching to bigger brands',
    'Pivoting to a new niche',
    'Needing a steady side income',
    'Testing new content formats',
    'Responding quickly to trends',
    'Growing with real campaigns',
  ],
};

export const HOW_STEPS = [
  {
    n: '1',
    title: 'Pick your plan',
    body: 'Choose the Starter Collab (3 posts) or the Signature Collab (12 posts) that fits your goal.',
    color: '#EC341C',
  },
  {
    n: '2',
    title: 'Fill the brief',
    body: 'Tell us about your brand, budget, tone and the kind of creator you want to work with.',
    color: '#B4ACF4',
  },
  {
    n: '3',
    title: 'Collab & grow',
    body: 'We match you with the right creators. You approve, they create, everyone wins.',
    color: '#AD7154',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "Our little bakery went from 400 walk-ins a month to being fully booked on weekends. The creator we matched with just got us.",
    name: 'AISHWARYA R.',
    role: 'FOUNDER, CRUMB & CO.',
    avatar: 'https://images.pexels.com/photos/38507440/pexels-photo-38507440.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    color: '#B4ACF4',
  },
  {
    id: 2,
    quote:
      "I finally get paid to shoot the kind of content I love. Three campaigns in and it already covered my new camera.",
    name: 'KABIR M.',
    role: 'FOOD & LIFESTYLE CREATOR',
    avatar: 'https://images.pexels.com/photos/37676879/pexels-photo-37676879.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    color: '#EC341C',
  },
  {
    id: 3,
    quote:
      "We used to cold-DM influencers for weeks. Now the right creators pitch us. Total game changer for our MSME.",
    name: 'CECILIA D.',
    role: 'CO-FOUNDER, LEAF & LIME',
    avatar: 'https://images.pexels.com/photos/5920775/pexels-photo-5920775.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    color: '#9395CE',
  },
  {
    id: 4,
    quote:
      "The dashboard, the brief, the payments, all in one place. My studio finally has a proper pipeline.",
    name: 'JESSE T.',
    role: 'STUDIO OWNER',
    avatar: 'https://images.pexels.com/photos/6888761/pexels-photo-6888761.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    color: '#AD7154',
  },
];

export const PRICING = [
  {
    id: 'starter',
    badge: 'S',
    name: 'The Starter Collab',
    tagline:
      "Dip your toes in - get an instant match with 3 creators for tailor-made posts.",
    price: '120',
    currency: 'USD',
    features: [
      '3-day turnaround',
      '1 round of revisions',
      'Add-on: Editable Canva files',
      'Verified creator match',
    ],
    cta: 'GRAB A STARTER',
    color: '#EC341C',
  },
  {
    id: 'signature',
    badge: 'L',
    name: 'The Signature Collab',
    tagline:
      'Growth on autopilot - 12 posts across a curated set of creators for your brand.',
    price: '400',
    currency: 'USD',
    features: [
      '5-day turnaround',
      '2 rounds of revisions',
      'Add-on: Editable Canva files',
      'Priority creator pool',
      'Campaign report',
    ],
    cta: 'GRAB SIGNATURE',
    color: '#EC341C',
    highlight: true,
  },
];

export const FAQS = [
  {
    q: 'Who is CreatorConnect for?',
    a: 'We are built for small businesses, cafes, restaurants, MSMEs and D2C startups who want to grow with real creators, and for content creators who want steady paid work.',
  },
  {
    q: 'How do you match brands with creators?',
    a: 'You fill a short brief and we hand-pick creators who fit your niche, budget and tone. You always get final approval before a campaign starts.',
  },
  {
    q: 'How do creators get paid?',
    a: 'Creators get paid directly through the platform once the brand approves the content. No chasing invoices, no awkward follow-ups.',
  },
  {
    q: 'Is there a long contract?',
    a: 'Never. Every collab is booked as a one-off bundle. Come back whenever you need us.',
  },
  {
    q: 'Do you work outside India?',
    a: 'Yes. Our creator network is global and payments are supported in multiple currencies.',
  },
];

export const FOOTER = {
  brand: 'CreatorConnect',
  tagline:
    'A friendly marketplace where creators and brands actually find each other.',
  columns: [
    {
      title: 'EXPLORE',
      links: ['For Brands', 'For Creators', 'Success Stories', 'Blog'],
    },
    {
      title: 'COMPANY',
      links: ['About', 'Careers', 'Press', 'Contact'],
    },
    {
      title: 'LEGAL',
      links: ['Terms of Service', 'Privacy Policy', 'Creator Agreement', 'Cookie Policy'],
    },
  ],
  copyright: '\u00a9 2026 CreatorConnect. Made with a lot of coffee.',
};
