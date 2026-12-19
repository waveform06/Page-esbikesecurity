export const SITE = {
  name: 'ebikesecurity.co.uk',
  tagline: 'Independent advice on keeping your e-bike and e-scooter safe from thieves',
  url: 'https://ebikesecurity.co.uk',
  // Change this to a real inbox before launch.
  contactEmail: 'hello@ebikesecurity.co.uk',
};

// Signal red: reserved for attacks (RAL 3001 signal red family).
export const ATTACK_RED = '#C1121C';

// One entry per topic. Each topic has a "best of" page, a "how to choose" guide,
// one colour from the RAL "signal" family (lightness-adjusted to hold 3:1 on both
// grounds; see docs/design/DESIGN-LOG.md, Move M1), and the attack it answers.
export const TOPICS = [
  {
    key: 'locks',
    verb: 'slowed by',
    legend: 'against angle grinders',
    n: 1,
    label: 'Locks',
    hue: '#A68400',
    blurb: 'Diamond-rated D-locks, chains and folding locks for when you leave the bike in public.',
    attack: 'Angle grinder',
    attackGlyph: 'grinder',
    fix: 'Diamond-rated lock',
    fixGlyph: 'dlock',
    best: '/best/e-bike-locks/',
    guide: '/how-to-choose/e-bike-locks/',
  },
  {
    key: 'second-locks',
    verb: 'slowed again by',
    legend: 'against bolt cutters',
    n: 2,
    label: 'Second locks',
    hue: '#D2733F',
    blurb: 'Frame locks, plug-in chains and mini D-locks, so a thief needs two tools and more time.',
    attack: 'Bolt cutters',
    attackGlyph: 'cutters',
    fix: 'Second lock, different type',
    fixGlyph: 'framelock',
    best: '/best/second-locks/',
    guide: '/how-to-choose/second-locks/',
  },
  {
    key: 'home-security',
    verb: 'resisted by',
    legend: 'against lift and carry',
    n: 3,
    label: 'Home security',
    hue: '#0C7592',
    blurb: 'Ground anchors, wall anchors, heavy chains and steel sheds for garages, sheds and gardens.',
    attack: 'Lift and carry',
    attackGlyph: 'lift',
    fix: 'Ground anchor',
    fixGlyph: 'anchor',
    best: '/best/home-security/',
    guide: '/how-to-choose/home-security/',
  },
  {
    key: 'trackers',
    verb: 'traced with',
    legend: 'helps find it if driven away',
    n: 4,
    label: 'Trackers & alarms',
    hue: '#3A6FE0',
    blurb: 'Bluetooth tags, GPS trackers and built-in systems to help you get a stolen bike back.',
    attack: 'Driven away',
    attackGlyph: 'van',
    fix: 'Hidden tracker',
    fixGlyph: 'tracker',
    best: '/best/trackers-and-alarms/',
    guide: '/how-to-choose/trackers-and-alarms/',
  },
  {
    key: 'marking',
    verb: 'deterred by',
    legend: 'deters resale',
    n: 5,
    label: 'Marking kits',
    hue: '#B54FD0',
    blurb: 'Police-recognised marking and registration, so a stolen bike is harder to sell, and police can return it if they recover it.',
    attack: 'Sold on',
    attackGlyph: 'tag',
    fix: 'Registered marking',
    fixGlyph: 'mark',
    best: '/best/marking-kits/',
    guide: '/how-to-choose/marking-kits/',
  },
  {
    key: 'insurance',
    verb: 'covered by',
    legend: 'pays out if never recovered',
    n: 6,
    label: 'Insurance',
    hue: '#13A04A',
    blurb: 'Specialist UK e-bike insurers compared, and the lock and storage rules that decide claims.',
    attack: 'Never recovered',
    attackGlyph: 'gone',
    fix: 'Specialist insurance',
    fixGlyph: 'shield',
    best: '/best/insurance/',
    guide: '/how-to-choose/insurance/',
  },
] as const;

export type TopicKey = (typeof TOPICS)[number]['key'];
export type Topic = (typeof TOPICS)[number];

// Keep the last two words of a label together (no orphan on phones).
export const keepEnd = (t: string) => t.replace(/-/g, '\u2011').replace(/ (\S+)$/, '\u00a0$1');
