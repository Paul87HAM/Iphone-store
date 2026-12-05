// Mock catalogue for Apex Mobile. Prices in South African rand, VAT included.
export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'i16', label: 'iPhone 16 series' },
  { id: 'i15', label: 'iPhone 15 series' },
  { id: 'older', label: 'iPhone 14 & older' },
  { id: 'preowned', label: 'Pre-owned' },
  { id: 'acc', label: 'Accessories' },
];

// Storage tiers: [id, extra cost over the model's base capacity].
const LABEL = { 64: '64 GB', 128: '128 GB', 256: '256 GB', 512: '512 GB', '1tb': '1 TB' };
const ST = (...tiers) => tiers.map(([id, delta]) => ({ id: String(id), label: LABEL[id], delta }));
const ST128 = [[128, 0], [256, 2500], [512, 7000]];
const ST128T = [...ST128, ['1tb', 11500]];
const ST256T = [[256, 0], [512, 4500], ['1tb', 9000]];

// Cases and screen protectors are model-specific.
const FITS = ['16 Pro Max', '16 Pro', '16 / 16 Plus', '15 Pro Max', '15 Pro', '15', '14', '13'].map((m) => ({
  id: m.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  label: `iPhone ${m}`,
  delta: 0,
}));

// condition: new, or certified pre-owned at a discount (a fraction of the configured price)
export const CONDITIONS = [
  { id: 'new', label: 'New', note: 'sealed box', factor: 1 },
  { id: 'gradeA', label: 'Pre-owned · Grade A', note: 'like new', factor: 0.78 },
  { id: 'gradeB', label: 'Pre-owned · Grade B', note: 'light marks', factor: 0.68 },
];

export const WARRANTY = { id: 'care', label: 'Apex Care+ · 24 months', note: 'accidental damage & battery', delta: 2499 };

const C = (id, label, hex) => ({ id, label, hex });
const PRO16 = [C('desert', 'Desert Titanium', '#bfa48a'), C('natural', 'Natural Titanium', '#a7a39b'), C('white', 'White Titanium', '#e6e3dc'), C('black', 'Black Titanium', '#3a3937')];
const STD16 = [C('ultramarine', 'Ultramarine', '#7b8ed8'), C('teal', 'Teal', '#9fc4bc'), C('pink', 'Pink', '#eab7c9'), C('white', 'White', '#f1f0ec'), C('black', 'Black', '#3b3c3e')];
const PRO15 = [C('natural', 'Natural Titanium', '#a7a39b'), C('blue', 'Blue Titanium', '#3f4a5a'), C('white', 'White Titanium', '#e6e3dc'), C('black', 'Black Titanium', '#3a3937')];
const STD15 = [C('blue', 'Blue', '#cfdbe3'), C('pink', 'Pink', '#ecd3d6'), C('yellow', 'Yellow', '#eee7c6'), C('green', 'Green', '#d3dfcf'), C('black', 'Black', '#3d4043')];
const STD14 = [C('blue', 'Blue', '#a8bccf'), C('purple', 'Purple', '#d9d0e3'), C('midnight', 'Midnight', '#30343b'), C('starlight', 'Starlight', '#efe8dc'), C('red', '(PRODUCT)RED', '#c22a33')];
const STD13 = [C('pink', 'Pink', '#f3d6d6'), C('blue', 'Blue', '#2f5a7c'), C('midnight', 'Midnight', '#30343b'), C('starlight', 'Starlight', '#efe8dc'), C('green', 'Green', '#3f5546')];
const SE3 = [C('midnight', 'Midnight', '#30343b'), C('starlight', 'Starlight', '#efe8dc'), C('red', '(PRODUCT)RED', '#c22a33')];

export const PRODUCTS = [
  {
    id: 'i16-pro-max',
    cat: 'i16',
    kind: 'phone',
    name: 'iPhone 16 Pro Max',
    desc: '6.9″ display, A18 Pro, 5× telephoto and the longest battery life on an iPhone.',
    price: 29999,
    img: 'images/iphone-16-pro-max.jpg',
    storage: ST(...ST256T),
    colours: PRO16,
    preowned: true,
    tag: 'New in',
  },
  {
    id: 'i16-pro',
    cat: 'i16',
    kind: 'phone',
    name: 'iPhone 16 Pro',
    desc: '6.3″ titanium design, A18 Pro, Camera Control and 48 MP Fusion camera.',
    price: 25999,
    img: 'images/iphone-16-pro.jpg',
    storage: ST(...ST128T),
    colours: PRO16,
    preowned: true,
  },
  {
    id: 'i16-plus',
    cat: 'i16',
    kind: 'phone',
    name: 'iPhone 16 Plus',
    desc: 'A big 6.7″ screen, A18 chip, Action button and all-day-plus battery.',
    price: 22999,
    img: 'images/iphone-16-plus.jpg',
    storage: ST(...ST128),
    colours: STD16,
  },
  {
    id: 'i16',
    cat: 'i16',
    kind: 'phone',
    name: 'iPhone 16',
    desc: '6.1″, A18 chip, Camera Control and a 48 MP Fusion camera in five colours.',
    price: 19999,
    img: 'images/iphone-16.jpg',
    storage: ST(...ST128),
    colours: STD16,
    tag: 'Best seller',
  },
  {
    id: 'i15-pro-max',
    cat: 'i15',
    kind: 'phone',
    name: 'iPhone 15 Pro Max',
    desc: 'The first titanium iPhone: 6.7″, A17 Pro, 5× tetraprism telephoto, USB-C.',
    price: 24999,
    img: 'images/iphone-15-pro-max.jpg',
    storage: ST(...ST256T),
    colours: PRO15,
    preowned: true,
  },
  {
    id: 'i15-pro',
    cat: 'i15',
    kind: 'phone',
    name: 'iPhone 15 Pro',
    desc: '6.1″ titanium, A17 Pro, Action button and a 48 MP main camera.',
    price: 21999,
    img: 'images/iphone-15-pro.jpg',
    storage: ST(...ST128T),
    colours: PRO15,
    preowned: true,
  },
  {
    id: 'i15',
    cat: 'i15',
    kind: 'phone',
    name: 'iPhone 15',
    desc: 'Dynamic Island, 48 MP camera and USB-C in a colour-infused glass back.',
    price: 16999,
    img: 'images/iphone-15.jpg',
    storage: ST(...ST128),
    colours: STD15,
    preowned: true,
  },
  {
    id: 'i14',
    cat: 'older',
    kind: 'phone',
    name: 'iPhone 14',
    desc: '6.1″ Super Retina XDR, A15 Bionic, Crash Detection and a dependable dual camera.',
    price: 13999,
    img: 'images/iphone-14.jpg',
    storage: ST(...ST128),
    colours: STD14,
    preowned: true,
  },
  {
    id: 'i13',
    cat: 'older',
    kind: 'phone',
    name: 'iPhone 13',
    desc: 'Compact, quick and still excellent: A15 Bionic and Cinematic mode video.',
    price: 11499,
    img: 'images/iphone-13.jpg',
    storage: ST(...ST128),
    colours: STD13,
    preowned: true,
  },
  {
    id: 'ise3',
    cat: 'older',
    kind: 'phone',
    name: 'iPhone SE (3rd gen)',
    desc: 'Touch ID, A15 Bionic and 5G in the classic 4.7″ design. Our most affordable iPhone.',
    price: 8999,
    img: 'images/iphone-se.jpg',
    storage: ST([64, 0], [128, 1000], [256, 3500]),
    colours: SE3,
    preowned: true,
  },
  {
    id: 'magsafe',
    cat: 'acc',
    kind: 'acc',
    name: 'MagSafe Charger',
    desc: 'Snaps onto the back of iPhone 12 and later for up to 25 W wireless charging.',
    price: 899,
    img: 'images/acc-magsafe.jpg',
    options: [
      { id: '1m', label: '1 m', delta: 0 },
      { id: '2m', label: '2 m', delta: 200 },
    ],
    optionLabel: 'Cable length',
  },
  {
    id: 'adapter',
    cat: 'acc',
    kind: 'acc',
    name: '20W USB-C Power Adapter',
    desc: 'Fast-charges iPhone to 50% in around 30 minutes. SA three-pin plug.',
    price: 449,
    img: 'images/acc-adapter.jpg',
  },
  {
    id: 'cable',
    cat: 'acc',
    kind: 'acc',
    name: 'USB-C Charge Cable',
    desc: 'Woven USB-C to USB-C cable for iPhone 15 and 16, charging and data.',
    price: 399,
    img: 'images/acc-cable.jpg',
    options: [
      { id: '1m', label: '1 m', delta: 0 },
      { id: '2m', label: '2 m', delta: 100 },
      { id: 'lightning', label: 'USB-C to Lightning, 1 m', delta: 50 },
    ],
    optionLabel: 'Type',
  },
  {
    id: 'case',
    cat: 'acc',
    kind: 'acc',
    name: 'Clear Case with MagSafe',
    desc: 'Optically clear, scratch-resistant and resists yellowing. Tell us your model.',
    price: 799,
    img: 'images/acc-case.jpg',
    options: FITS,
    optionLabel: 'For which iPhone?',
  },
  {
    id: 'glass',
    cat: 'acc',
    kind: 'acc',
    name: 'Screen Protector, fitted',
    desc: 'Tempered 9H glass with oleophobic coating. Fitted free in store while you wait.',
    price: 349,
    img: 'images/acc-glass.jpg',
    options: FITS,
    optionLabel: 'For which iPhone?',
  },
];

/** The trade-in credit line added from the estimator. Its price comes from the line itself. */
export const TRADE_IN = {
  id: 'trade-in',
  kind: 'trade',
  name: 'Trade-in credit',
  desc: 'Estimated credit, confirmed when we inspect the phone.',
  price: 0,
  img: null,
};

export const getItem = (id) => (id === TRADE_IN.id ? TRADE_IN : PRODUCTS.find((p) => p.id === id));

/** Pre-owned listings (shown under the "Pre-owned" filter). */
export const isPreownedVisible = (p) => !!p.preowned;
export const fromPrice = (p, cond = 'new') => Math.round((p.price * (CONDITIONS.find((c) => c.id === cond)?.factor ?? 1)) / 100) * 100 - 1;

/** Price of one unit with the chosen storage, condition, option and extended warranty. */
export function unitPrice(item, { storage, condition = 'new', option, care, credit } = {}) {
  if (item.kind === 'trade') return -Math.abs(credit || 0);
  const s = item.storage?.find((x) => x.id === storage)?.delta ?? 0;
  const o = item.options?.find((x) => x.id === option)?.delta ?? 0;
  const factor = item.preowned ? CONDITIONS.find((c) => c.id === condition)?.factor ?? 1 : 1;
  const base = item.price + s;
  // pre-owned prices end in 99 like the new ones
  const configured = factor === 1 ? base : Math.round((base * factor) / 100) * 100 - 1;
  return configured + o + (care ? WARRANTY.delta : 0);
}

/** Human summary of a configuration, e.g. "256 GB · Desert Titanium · Pre-owned Grade A". */
export function describe(item, { storage, colour, condition, option, care, note, trade } = {}) {
  if (item.kind === 'trade') return trade || '';
  const parts = [];
  if (item.storage) parts.push(item.storage.find((x) => x.id === storage)?.label);
  if (item.colours && colour !== 'other') parts.push(item.colours.find((x) => x.id === colour)?.label);
  if (item.preowned && condition) parts.push(CONDITIONS.find((c) => c.id === condition)?.label);
  if (item.options) parts.push(item.options.find((x) => x.id === option)?.label);
  if (care) parts.push(WARRANTY.label);
  if (note?.trim()) parts.push(`Other: ${note.trim()}`);
  return parts.filter(Boolean).join(' · ');
}

/** Longest special request a customer can type with "Other". */
export const NOTE_MAX = 80;

export const STORE_HOURS = [
  ['Mon – Fri', '09:00 – 18:00'],
  ['Saturday', '09:00 – 15:00'],
  ['Sunday', 'Closed'],
];

export const DELIVERY_FEE = 99;
export const FREE_DELIVERY_FROM = 10000;
export const PROVINCES = ['Western Cape', 'Gauteng', 'KwaZulu-Natal', 'Eastern Cape', 'Free State', 'Limpopo', 'Mpumalanga', 'North West', 'Northern Cape'];

/* ---------------------------------------------------------------- trade-in */
// Base credit for a working phone in good condition at its smallest capacity.
export const TRADE_MODELS = [
  { id: 't15pm', label: 'iPhone 15 Pro Max', base: 13500 },
  { id: 't15p', label: 'iPhone 15 Pro', base: 11500 },
  { id: 't15', label: 'iPhone 15 / 15 Plus', base: 8500 },
  { id: 't14p', label: 'iPhone 14 Pro / Pro Max', base: 8000 },
  { id: 't14', label: 'iPhone 14 / 14 Plus', base: 6000 },
  { id: 't13', label: 'iPhone 13 series', base: 4500 },
  { id: 't12', label: 'iPhone 12 series', base: 3000 },
  { id: 't11', label: 'iPhone 11 series', base: 2000 },
  { id: 'tse', label: 'iPhone SE (2nd / 3rd gen)', base: 1500 },
];
export const TRADE_STORAGE = [
  { id: '64', label: '64 GB', add: 0 },
  { id: '128', label: '128 GB', add: 400 },
  { id: '256', label: '256 GB', add: 1000 },
  { id: '512', label: '512 GB', add: 1800 },
  { id: '1tb', label: '1 TB', add: 2600 },
];
// condition slider, 0..3
export const TRADE_CONDITION = [
  { label: 'Cracked or faulty', factor: 0.3, note: 'Screen or back cracked, or a part does not work.' },
  { label: 'Fair', factor: 0.65, note: 'Visible scratches or dents, everything works.' },
  { label: 'Good', factor: 0.85, note: 'Light signs of use, no cracks.' },
  { label: 'Excellent', factor: 1, note: 'Looks close to new, battery 85% or higher.' },
];
/** Estimated credit, rounded to R 50. Unknown ("Other") models get a cautious estimate. */
export function tradeEstimate({ model, storage, condition }) {
  const m = TRADE_MODELS.find((x) => x.id === model);
  const base = m ? m.base : 1000;
  const s = TRADE_STORAGE.find((x) => x.id === storage)?.add ?? 0;
  const f = TRADE_CONDITION[condition]?.factor ?? 1;
  return Math.round(((base + s) * f) / 50) * 50;
}
