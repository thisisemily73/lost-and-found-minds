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
    { platform: 'Instagram', handle: '@lostandfoundminds', url: 'https://www.instagram.com/lostandfoundminds/' },
    { platform: 'TikTok', handle: '@lostandfoundminds', url: 'https://www.tiktok.com/@lostandfoundminds' },
  ],
}

// Nav jump-links, in page order. The `id` must match a section's id on the page.
export const navLinks = [
  { id: 'goal', label: 'Our Goal' },
  { id: 'story', label: 'Our Story' },
  { id: 'team', label: 'Our Team' },
  { id: 'events', label: 'Events' },
  // a separate page instead of a section on the home page
  { page: '/research', label: 'Research' },
  { id: 'support', label: 'Support & Contact' },
]

// The numbers under the hero buttons. The "upcoming events" number is
// counted from the events list below automatically.
export const impact = [
  { value: '50', label: 'student members' },
  { value: '100%', label: "of what we raise goes to Alzheimer's science and care" },
]

// Our Story, split into parts so the page can lay it out like a memory.
// The words are Alya's own; edit them here.
export const story = {
  heading: 'Our Story',

  // big opening quote + the sentence after it
  opening: {
    quote: 'I love you.',
    text: "Those are the words my grandfather still says, even as Alzheimer's takes so much else away.",
  },

  paragraphs: [
    'My grandfather was a man who built something from nothing, with his own hands, his own courage.',
    "He faced injustice in Türkiye that traumatized him. And today, my grandfather has Alzheimer's.",
    'I moved to America not so long ago, but distance does not make this easier. I carry him in every decision I make.',
  ],

  // the song, shown as a quote
  song: {
    intro: 'I hear him singing,',
    lyric: 'Under a sitting just like thee, there were sitting you and me, oh oh happy we will be.',
  },

  // the full-width "Why are we here?" moment
  question: {
    intro: 'I hear him asking, "Why are we here?" — a question that breaks my heart and also became my mission.',
    heading: 'Why are we here?',
    answers: [
      'We are here to remember for those who cannot.',
      'We are here to fight for families who feel alone.',
      'We are here to turn pain into purpose.',
    ],
  },

  founder: 'That is why I, Alya Pirincci, founded Lost & Found Minds.',

  closing: [
    "What started as one girl's love for her grandfather is now a 50-member student-led organization. We are young, but we are serious. We organize fundraisers, benefit nights, ticket events, bake sales, and awareness campaigns. We partner with businesses and teams who believe Alzheimer's families deserve more. Every dollar we raise goes to Alzheimer's science and care, with the Alzheimer's Association as our biggest supporter.",
    "We do this because Alzheimer's is not just forgetting a name. It is watching a strong man lose pieces of himself. It is caregivers giving everything, every day, with almost no recognition. It is families grieving someone who is still here.",
  ],

  // the last lines, shown large
  final: [
    'This is for my grandfather. This is for every grandparent, every caregiver, every family holding on to memories.',
    "We are students. We are daughters, sons, granddaughters, and grandsons. And we will not stop until Alzheimer's families are seen, supported, and never alone.",
  ],
}

// Memory Wall text. New memories wait for approval before they appear
// (approve them in the Firebase console: Firestore > memories > set approved to true).
export const memoryWall = {
  heading: 'Memory Wall',
  intro:
    'Share a memory of someone you love. Once our team has read it, it joins the wall, so no story is forgotten.',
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

// OUR TEAM
// To add, remove or rename someone, edit the lists below.
export const team = {
  executive: [
    { name: 'Alya', role: 'Founder / President' },
    { name: 'Yunus Ali', role: 'Cofounder / Vice President' },
    { name: 'Eflal', role: 'Cofounder / Vice President' },
    { name: 'Mahnoor', role: 'Vice President' },
    { name: 'Beesan', role: 'Vice President' },
    { name: 'Emily', role: 'Tech Manager / President' },
    { name: 'Zainab', role: 'Secretary' },
    { name: 'Shakhina', role: 'Research Lead' },
    { name: 'Sarah', role: 'Treasurer' },
    { name: 'Alina', role: 'Art Team Lead' },
  ],
  // leader: null means the team has no single leader
  groups: [
    {
      name: 'Operations Team',
      leader: 'Eflal',
      members: ['Isil', 'Mahira', 'Mila', 'Ella', 'Nurbanu', 'Gulru', 'Semra H.'],
    },
    {
      name: 'Art Team',
      leader: 'Alina',
      members: ['Ece Elif', 'Merve', 'Mina', 'Sarah', 'Zehra', 'Zulal'],
    },
    {
      name: 'Events Team',
      leader: 'Mahnoor',
      members: ['Safiye', 'Asli', 'Elif', 'Esra', 'Meryem', 'Neva', 'Said', 'Busra Nil', 'Betul', 'Rana', 'Semra Y.', 'Zeynep', 'Nurbanu', 'Aisha', 'Azra'],
    },
    {
      name: 'Finance Team',
      leader: 'Yunus Ali',
      members: ['Beesan', 'Bryan', 'Esther', 'Sumeyra', 'Azra'],
    },
    {
      name: 'Social Media Team',
      leader: 'Beesan',
      members: ['Adina', 'Amineh', 'Farrah', 'Jenna', 'Mahek', 'Sumeyra'],
    },
    {
      name: 'Research Team',
      leader: 'Shakhina',
      members: ['Aylin', 'Fukaina', 'Havvanur', 'Yasina', 'Rana', 'Tasnuva', 'Nilgun'],
    },
    {
      name: 'Tech Team',
      leader: null,
      members: ['Emily', 'Clarisse', 'Benjamin'],
    },
  ],
}

// Profile pictures. Type 'girl' or 'boy' next to each name to choose their
// cartoon picture; leave it '' to show their first initial instead.
// Later, to use a real photo, put it in /public/team and write its file name,
// e.g. Alya: 'alya.jpg'.
export const teamPictures = {
  Alya: '',
  'Yunus Ali': '',
  Eflal: '',
  Mahnoor: '',
  Beesan: '',
  Emily: '',
  Zainab: '',
  Shakhina: '',
  Sarah: '',
  Alina: '',
  Isil: '',
  Mahira: '',
  Mila: '',
  Ella: '',
  Nurbanu: '',
  Gulru: '',
  'Semra H.': '',
  'Ece Elif': '',
  Merve: '',
  Mina: '',
  Zehra: '',
  Zulal: '',
  Safiye: '',
  Asli: '',
  Elif: '',
  Esra: '',
  Meryem: '',
  Neva: '',
  Said: '',
  'Busra Nil': '',
  Betul: '',
  Rana: '',
  'Semra Y.': '',
  Zeynep: '',
  Aisha: '',
  Bryan: '',
  Esther: '',
  Sumeyra: '',
  Azra: '',
  Adina: '',
  Amineh: '',
  Farrah: '',
  Jenna: '',
  Mahek: '',
  Aylin: '',
  Fukaina: '',
  Havvanur: '',
  Yasina: '',
  Tasnuva: '',
  Nilgun: '',
  Clarisse: '',
  Benjamin: '',
}

// MONTHLY ALZHEIMER'S RESEARCH (its own page)
// Add a new entry at the TOP each month. Each one shows as a card.
//   {
//     month: 'January 2027',
//     title: 'A short headline',
//     summary: 'Two or three sentences in plain language.',
//     author: 'Shakhina',                      // who wrote it
//     source: { title: 'Name of the study or article', url: 'https://...' },
//   },
export const research = {
  intro:
    "Every month, our Research Team reads about the latest Alzheimer's research and explains it in plain, simple language, so everyone can understand where the science is heading.",
  updates: [],
}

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
