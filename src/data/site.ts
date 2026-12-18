export const SITE = {
  name: 'ebikesecurity.co.uk',
  tagline: 'Independent advice on keeping your e-bike (and e-scooter) safe from thieves',
  url: 'https://ebikesecurity.co.uk',
  // Change this to a real inbox before launch.
  contactEmail: 'hello@ebikesecurity.co.uk',
};

// One entry per topic. Each topic has a "best of" page and a "how to choose" guide.
export const TOPICS = [
  {
    key: 'locks',
    label: 'Locks',
    blurb: 'Diamond-rated D-locks, chains and folding locks that stand up to organised thieves.',
    best: '/best/e-bike-locks/',
    guide: '/how-to-choose/e-bike-locks/',
  },
  {
    key: 'second-locks',
    label: 'Second locks',
    blurb: 'Frame locks, plug-in chains and mini D-locks to make your bike a harder target.',
    best: '/best/second-locks/',
    guide: '/how-to-choose/second-locks/',
  },
  {
    key: 'home-security',
    label: 'Home security',
    blurb: 'Ground anchors, wall anchors, heavy chains and steel sheds for garages and gardens.',
    best: '/best/home-security/',
    guide: '/how-to-choose/home-security/',
  },
  {
    key: 'trackers',
    label: 'Trackers & alarms',
    blurb: 'Bluetooth tags, GPS trackers and built-in systems to help you get your bike back.',
    best: '/best/trackers-and-alarms/',
    guide: '/how-to-choose/trackers-and-alarms/',
  },
  {
    key: 'marking',
    label: 'Marking kits',
    blurb: 'Police-recognised marking and registration so a stolen bike can be returned.',
    best: '/best/marking-kits/',
    guide: '/how-to-choose/marking-kits/',
  },
  {
    key: 'insurance',
    label: 'Insurance',
    blurb: 'Specialist UK e-bike insurers compared, and what to check before you buy.',
    best: '/best/insurance/',
    guide: '/how-to-choose/insurance/',
  },
] as const;

export type TopicKey = (typeof TOPICS)[number]['key'];
