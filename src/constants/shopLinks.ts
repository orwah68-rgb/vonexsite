// Links into shop.vonex.ca. Collection handles checked against the live
// Shopify store on 30 Sept 2026 — if a collection is renamed in Shopify,
// update it here and every page follows.
export const SHOP = 'https://shop.vonex.ca';
export const shopSearch = (q: string) => `${SHOP}/search?q=${encodeURIComponent(q)}`;
const col = (handle: string) => `${SHOP}/collections/${handle}`;

export const SHOP_LINKS = {
  all: col('shop-all'),
  deals: col('deals-of-the-week'),
  toner: col('toner-cartridges-canada'),
  ink: col('printer-ink-cartridges-canada'),
  maintenance: col('cleaning-maintenance'),
  receiptPaper: col('thermal-paper-iconex'),
  hpToner: col('hp-toner-canada'),
  hpInk: col('hp-ink-cartridges-canada'),
  canon: col('canon-supplies'),
  canonToner: col('canon-toner-cartridges-canada'),
  brotherToner: col('brother-toner-cartridges-canada'),
  brotherInk: col('brother-ink-cartridges-canada'),
  lexmark: col('original-lexmark-toner'),
  xerox: col('xerox-toner'),
  konica: col('konica-minolta'),
  sharp: col('sharp-canada'),
  epsonInk: col('epson-ink-cartridges-canada'),
  samsung: col('samsung'),
  // No dedicated collection in the shop yet — these use the shop search.
  kyocera: shopSearch('kyocera toner'),
  ricoh: shopSearch('ricoh toner'),
  zebra: shopSearch('zebra'),
  drums: shopSearch('drum unit'),
  labels: shopSearch('labels'),
};
