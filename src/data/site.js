// SITE CONTENT

export const site = {
  name: 'Lost & Found Minds',

  // The big ribbon artwork at the top of the page (lives in the /public folder).
  heroImage: 'hero-banner.webp',

  // The round club logo (top bar + browser tab icon), also in /public.
  logo: 'logo.png',

  // TODO: replace with real donation page (GoFundMe, Venmo, charity page...)
  donateUrl: 'https://www.example.com/donate',

  email: 'lostandfoundminds0@gmail.com',

  socials: [
    { platform: 'Instagram', handle: '@lostandfoundminds', url: 'https://www.instagram.com/' },
    { platform: 'TikTok', handle: '@lostandfoundminds', url: 'https://www.tiktok.com/' },
  ],
}

// Nav jump-links. The `id` must match a section's id on the page.
export const navLinks = [
  { id: 'story', label: 'Our Story' },
  { id: 'goal', label: 'Our Goal' },
  { id: 'events', label: 'Events' },
  { id: 'support', label: 'Support & Contact' },
]

export const story = {
  heading: 'Our Story',
  paragraphs: [
    'Lost & Found Minds is a student-led organization dedicated to raising awareness about Alzheimer’s disease and supporting families affected by it. Our club was founded by Alya Pirincci, a junior in high school. Alya’s grandfather was diagnosed with Alzheimer’s, and she wants to protect the memories that Alzheimer’s can take away. Currently, our club has 47 members, and the Alzheimer’s Association is our biggest supporter.',
  ],
}

export const goals = [
  {
    icon: 'megaphone',
    title: 'Raise Awareness',
    text: "TODO: Short description of how you spread awareness about Alzheimer's.",
  },
  {
    icon: 'heart',
    title: 'Support Families',
    text: 'TODO: Short description of how you support families and caregivers.',
  },
  {
    icon: 'flask',
    title: 'Fund Research',
    text: 'TODO: Short description of the research or organizations you fundraise for.',
  },
]

// Add, remove or edit events here. They show up as cards automatically.
export const events = [
  {
    date: 'Jan 1-14',
    title: 'Coffee Beanery x LFM Fundraiser',
    location: 'Coffee Beanery',
    time: 'Any time during January 1-14',
    link: 'https:/invi.tt/YDS1', // RSVP or more-info link
  },
  {
    date: 'Jun 17',
    title: 'Scoop Night',
    location: 'Ben & Jerry’s, Ridgewood, NJ',
    time: 'Check back later for time!',
    link: '#',
  },
]

export const donate = {
  heading: 'Support Us',
  text: "TODO: Explain where donations go, e.g. Alzheimer's Association fundraisers or care packages for local families.",
  buttonLabel: 'Donate Here',
}
