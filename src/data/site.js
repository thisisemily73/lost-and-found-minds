// SITE CONTENT

export const site = {
  name: 'Lost & Found Minds',

  // The big ribbon artwork at the top of the page (lives in the /public folder).
  heroImage: 'hero_vectorized.svg',

  // The round club logo (top bar + browser tab icon), also in /public.
  logo: 'logo.png',

  // Donation page (always include https:// at the start of links)
  donateUrl: 'https://events.alz.org/fundraisers/alyapirincci/lost-and-found-minds',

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
    "I love you. Those are the words my grandfather still says, even as Alzheimer's takes so much else away.",
    'My grandfather was a man who built something from nothing, with his own hands, his own courage.',
    "He faced injustice in Türkiye that traumatized him. And today, my grandfather has Alzheimer's.",
    'I moved to America not so long ago, but distance does not make this easier. I carry him in every decision I make. I hear him singing, "Under a sitting just like thee, there were sitting you and me, oh oh happy we will be." I hear him asking, "Why are we here?" — a question that breaks my heart and also became my mission.',
    'Why are we here? We are here to remember for those who cannot. We are here to fight for families who feel alone. We are here to turn pain into purpose.',
    'That is why I, Alya Pirincci, founded Lost & Found Minds.',
    "What started as one girl's love for her grandfather is now a 50-member student-led organization. We are young, but we are serious. We organize fundraisers, benefit nights, ticket events, bake sales, and awareness campaigns. We partner with businesses and teams who believe Alzheimer's families deserve more. Every dollar we raise goes to Alzheimer's science and care, with the Alzheimer's Association as our biggest supporter.",
    "We do this because Alzheimer's is not just forgetting a name. It is watching a strong man lose pieces of himself. It is caregivers giving everything, every day, with almost no recognition. It is families grieving someone who is still here.",
    'This is for my grandfather. This is for every grandparent, every caregiver, every family holding on to memories.',
    "We are students. We are daughters, sons, granddaughters, and grandsons. And we will not stop until Alzheimer's families are seen, supported, and never alone.",
  ],
}

export const goals = [
  {
    icon: 'megaphone',
    title: 'Raise Awareness',
    text: 'Alzheimer\'s steals memories, we make sure families are never invisible.',
  },
  {
    icon: 'heart',
    title: 'Support Families',
    text: 'No caregiver should fight alone, we stand with them.',
  },
  {
    icon: 'flask',
    title: 'Fund Research',
    text: 'Every dollar fights for a cure, science, and care.',
  },
]

// Add, remove or edit events here. They show up as cards automatically.
// flyer (optional): put the flyer/banner image in /public/flyers and write its
// file name here, e.g. flyer: 'scoop-night.png'. Leave it out (or '') for no flyer.
export const events = [
  {
    date: 'Jan 1-14',
    title: 'Coffee Beanery x LFM Fundraiser',
    location: 'Coffee Beanery',
    time: 'Any time during January 1-14',
    link: 'https://invi.tt/YDS1', // RSVP or more-info link
    flyer: 'coffeebeanery_x_LFM.jpg', // e.g. 'coffee-beanery.png' (file goes in /public/flyers)
  },
  {
    date: 'Jan 16',
    title: 'Skate for a Cause: Alzheimer’s Fundraiser',
    location: 'Ridgewood High School',
    time: 'Check back later for time!',
    link: 'https://www.gofevo.com/event/Skatefor2',
    flyer: 'skateforacause.png',
  },
  {
    date: 'Feb 18',
    title: 'Panera Bread Fundraiser',
    location: '770 Route 17, Paramus, NJ 07652',
    time: '4 PM - 8 PM',
    link: 'https://fundraising.panerabread.com/share/4Hyz3lEIOdBWhrpiv3k4',
    flyer: 'panera_fundraiser.png',
  },
  {
    date: 'Jun 17',
    title: 'Scoop Night',
    location: 'Ben & Jerry’s, Ridgewood, NJ',
    time: 'Check back later for time!',
    link: '#',
    flyer: '',
  },
]

export const donate = {
  heading: 'Support Us',
  text: "We donate whatever we make to Alzheimer’s Association so they can safely deliver the money to Alzheimer’s care and science. You will see your donation in the “donate now” link.",
  buttonLabel: 'Donate Here',
}
