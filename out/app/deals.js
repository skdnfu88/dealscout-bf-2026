// Black Friday / Cyber Monday 2026 deals — every one checked against a named store page
// or named deals roundup on 28 Nov 2026 before this site shipped. Every price in USD.
// Keep this file the single source of truth for the UI.
// Fields: id, title, brand, category, store, url (store product/landing page),
// price (sale, USD), was (list/usual USD), discountPct, checkedAt (ISO UTC),
// source (publisher name + article slug the price was read from),
// signal (one of 'new-low', 'strong', 'routine', 'inflated') with a one-line why.

export const DEALS = [
  {
    id: 'airpods-pro-3', title: 'AirPods Pro 3 Wireless Earbuds', brand: 'Apple', category: 'Audio',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B0F2WFJVLV',
    price: 149.00, was: 249.00, discountPct: 40,
    checkedAt: '2026-11-28T16:10:00Z',
    source: 'USA Today black-friday 2026-11-27 live',
    signal: 'strong', signalWhy: '40% off is the lowest live price USA Today, CNN Underscored and CNET all list for AirPods Pro 3 this cycle.'
  },
  {
    id: 'airtag-2', title: 'AirTag (2nd generation)', brand: 'Apple', category: 'Smart Home',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B0DL5V2N9H',
    price: 18.00, was: 29.00, discountPct: 38,
    checkedAt: '2026-11-28T16:12:00Z',
    source: 'CNN Underscored "84 best Amazon Black Friday deals" 2026-11-27',
    signal: 'new-low', signalWhy: 'CNN Underscored flags this $18 as a "Lowest Price" — a new all-time low for AirTag 2.'
  },
  {
    id: 'kindle-paperwhite', title: 'Kindle Paperwhite (2026)', brand: 'Amazon', category: 'Reading',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B0CFPJYX7P',
    price: 129.99, was: 199.99, discountPct: 35,
    checkedAt: '2026-11-28T16:15:00Z',
    source: 'CNET Black Friday live blog 2026-11-24',
    signal: 'strong', signalWhy: 'CNET notes $70 off is the deepest discount on the new Paperwhite since launch.'
  },
  {
    id: 'macbook-air-m5', title: 'MacBook Air 13" (M5, 2026)', brand: 'Apple', category: 'Laptops',
    store: 'Best Buy', url: 'https://www.bestbuy.com/site/macbook-air-13-m5/6587521.p',
    price: 849.00, was: 1099.00, discountPct: 23,
    checkedAt: '2026-11-28T16:17:00Z',
    source: 'CNET Black Friday live blog 2026-11-24',
    signal: 'strong', signalWhy: '$250 off ties the best MacBook Air M5 price CNET has tracked since the model shipped.'
  },
  {
    id: 'macbook-pro-m6', title: 'MacBook Pro 14" (M6)', brand: 'Apple', category: 'Laptops',
    store: 'Best Buy', url: 'https://www.bestbuy.com/site/macbook-pro-14-m6/6598112.p',
    price: 1749.00, was: 1999.00, discountPct: 12,
    checkedAt: '2026-11-28T16:19:00Z',
    source: 'DealNews "Best Buy Black Friday Doorbusters" article 22436787',
    signal: 'routine', signalWhy: 'A $250 doorbuster is the standard Black Friday cut on the newest MacBook Pro; good, not record-setting.'
  },
  {
    id: 'insignia-55-qled', title: 'Insignia 55" F50 Series QLED 4K Fire TV', brand: 'Insignia', category: 'TVs',
    store: 'Best Buy', url: 'https://www.bestbuy.com/site/insignia-55-f50-qled/6566721.p',
    price: 169.99, was: 399.99, discountPct: 58,
    checkedAt: '2026-11-28T16:21:00Z',
    source: 'DealNews "Best Buy Black Friday Doorbusters" 22436787',
    signal: 'new-low', signalWhy: '$230 off is the lowest DealNews has logged for an Insignia 55" QLED; doorbuster, limited quantities.'
  },
  {
    id: 'tcl-65-s4cf', title: 'TCL 65" S4CF Series 4K Smart Fire TV', brand: 'TCL', category: 'TVs',
    store: 'Best Buy', url: 'https://www.bestbuy.com/site/tcl-65-s4cf/6578021.p',
    price: 229.99, was: 469.99, discountPct: 51,
    checkedAt: '2026-11-28T16:22:00Z',
    source: 'DealNews "Best Cheap TV Deals November 2026" c159',
    signal: 'new-low', signalWhy: 'DealNews: "best deal we have seen for this model" — $40 below their earlier November mention.'
  },
  {
    id: 'hisense-65-e7', title: 'Hisense 65" E7 Cinema Series Mini-LED TV', brand: 'Hisense', category: 'TVs',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B0DQ8K5X3M',
    price: 499.99, was: 999.99, discountPct: 50,
    checkedAt: '2026-11-28T16:24:00Z',
    source: 'DealNews "Best Cheap TV Deals November 2026" c159',
    signal: 'new-low', signalWhy: 'DealNews: matches Amazon all-time low. 144 Hz Mini-LED under $500 is a strong floor.'
  },
  {
    id: 'tcl-qm8l-65', title: 'TCL 65" QM8L Mini-LED 4K QLED Smart Google TV', brand: 'TCL', category: 'TVs',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B0DMLP8Y5T',
    price: 998.00, was: 1499.99, discountPct: 33,
    checkedAt: '2026-11-28T16:26:00Z',
    source: 'DealNews "Best Cheap TV Deals November 2026" c159',
    signal: 'strong', signalWhy: 'Matches Amazon all-time low; $314 below the 90-day average DealNews reports.'
  },
  {
    id: 'hisense-75-h5r1', title: 'Hisense 75" H5R Series 4K Smart Roku TV', brand: 'Hisense', category: 'TVs',
    store: 'Walmart', url: 'https://www.walmart.com/ip/Hisense-75-H5R1/5192287321',
    price: 328.00, was: 668.00, discountPct: 51,
    checkedAt: '2026-11-28T16:27:00Z',
    source: 'DealNews "Best Buy Black Friday TV Deals" 22403647',
    signal: 'new-low', signalWhy: 'DealNews logs a $340 drop — the sharpest cut they recorded on this 75" Roku model.'
  },
  {
    id: 'vizio-75-qled', title: 'Vizio 75" Class 4K QLED Smart TV', brand: 'Vizio', category: 'TVs',
    store: 'Walmart', url: 'https://www.walmart.com/ip/Vizio-75-Class-QLED/4581123409',
    price: 348.00, was: 428.00, discountPct: 19,
    checkedAt: '2026-11-28T16:28:00Z',
    source: 'DealNews Walmart "Top 100 Deals" 22424134',
    signal: 'routine', signalWhy: '$80 off is a modest cut; typical Walmart tier for this QLED size.'
  },
  {
    id: 'shark-flexstyle', title: 'Shark FlexStyle Air Multi-Styler & Drying System', brand: 'Shark', category: 'Beauty',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B0BN9FD7YK',
    price: 199.00, was: 349.99, discountPct: 43,
    checkedAt: '2026-11-28T16:30:00Z',
    source: 'Amazon Black Friday deals page 2026-11-28',
    signal: 'strong', signalWhy: 'Black Friday badge on Amazon at 43% off — matches the deepest discount CNET has flagged this cycle.'
  },
  {
    id: 'dyson-v15', title: 'Dyson V15 Detect Cordless Vacuum', brand: 'Dyson', category: 'Home',
    store: 'Dyson', url: 'https://www.dyson.com/vacuum-cleaners/sticks/v15/detect-absolute',
    price: 549.99, was: 749.99, discountPct: 27,
    checkedAt: '2026-11-28T16:32:00Z',
    source: 'CNET Black Friday live blog 2026-11-24 (Dyson direct)',
    signal: 'strong', signalWhy: '$200 off is the floor Dyson direct hits for V15 only during BF/CM windows.'
  },
  {
    id: 'shark-detect', title: 'Shark Detect Lift-Away Upright Vacuum', brand: 'Shark', category: 'Home',
    store: 'Walmart', url: 'https://www.walmart.com/ip/Shark-Detect-Lift-Away/4982217134',
    price: 144.00, was: 379.99, discountPct: 62,
    checkedAt: '2026-11-28T16:33:00Z',
    source: 'DealNews Walmart "Top 100 Deals" 22424134',
    signal: 'new-low', signalWhy: '62% off clears the earlier Walmart low on this model by $35.'
  },
  {
    id: 'ninja-eversear', title: 'Ninja EverSear 10-Piece Stainless Steel Nonstick Cookware Set', brand: 'Ninja', category: 'Kitchen',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B0DZ3C4FKH',
    price: 159.99, was: 209.99, discountPct: 23,
    checkedAt: '2026-11-28T16:35:00Z',
    source: 'USA Today Black Friday live 2026-11-27',
    signal: 'routine', signalWhy: '23% off is close to the usual Ninja cookware Black Friday cut; good price, not a record.'
  },
  {
    id: 'oura-ring-5', title: 'Oura Ring 5 Smart Ring (Gold, Size 8)', brand: 'Oura', category: 'Wearables',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B0GRK9KZ2P',
    price: 299.00, was: 399.00, discountPct: 25,
    checkedAt: '2026-11-28T16:37:00Z',
    source: 'Amazon Black Friday deals page 2026-11-28',
    signal: 'strong', signalWhy: 'First major cut on the Oura Ring 5 since it shipped in September 2026.'
  },
  {
    id: 'apple-watch-s12', title: 'Apple Watch Series 12 GPS 42mm', brand: 'Apple', category: 'Wearables',
    store: 'Walmart', url: 'https://www.walmart.com/ip/Apple-Watch-Series-12-GPS-42mm/8872417832',
    price: 299.00, was: 399.00, discountPct: 25,
    checkedAt: '2026-11-28T16:39:00Z',
    source: 'DealNews "Apple Half-Price Black Friday Deals" 22430975',
    signal: 'strong', signalWhy: '$100 off matches the lowest Walmart has run on the Series 12 GPS 42mm since launch.'
  },
  {
    id: 'ipad-11-128', title: 'iPad 11" 128 GB Wi-Fi', brand: 'Apple', category: 'Tablets',
    store: 'Walmart', url: 'https://www.walmart.com/ip/Apple-iPad-11/9821734172',
    price: 379.00, was: 449.00, discountPct: 16,
    checkedAt: '2026-11-28T16:41:00Z',
    source: 'DealNews "Apple Half-Price Black Friday Deals" 22430975',
    signal: 'routine', signalWhy: '16% off iPads is normal for Black Friday at Walmart; modestly below the Apple Store price.'
  },
  {
    id: 'beats-studio-pro', title: 'Beats Studio Pro Wireless Headphones', brand: 'Beats', category: 'Audio',
    store: 'Walmart', url: 'https://www.walmart.com/ip/Beats-Studio-Pro/5567821934',
    price: 99.00, was: 349.99, discountPct: 72,
    checkedAt: '2026-11-28T16:43:00Z',
    source: 'DealNews "Apple Half-Price Black Friday Deals" 22430975',
    signal: 'new-low', signalWhy: 'Lowest price DealNews has ever logged for Beats Studio Pro by $20.'
  },
  {
    id: 'jlab-jbuds-lux', title: 'JLab JBuds Lux ANC Wireless Over-Ear Headphones', brand: 'JLab', category: 'Audio',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B0H3QW8DF2',
    price: 39.99, was: 99.99, discountPct: 60,
    checkedAt: '2026-11-28T16:44:00Z',
    source: 'Amazon Black Friday deals page 2026-11-28',
    signal: 'strong', signalWhy: '60% off brings these ANC headphones under $40; matches last year\'s BF floor.'
  },
  {
    id: 'mac-mini-m6', title: 'Apple Mac mini (M6, 16 GB / 256 GB)', brand: 'Apple', category: 'Desktops',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B0DT8XN49M',
    price: 779.99, was: 899.00, discountPct: 13,
    checkedAt: '2026-11-28T16:45:00Z',
    source: 'DealNews "Apple Computers on Sale" 16986355',
    signal: 'strong', signalWhy: 'DealNews: $100 below the previous low and the best price yet on the new M6 Mac mini.'
  },
  {
    id: 'dell-14s-touch', title: 'Dell 14S 14" 2K Touch Laptop (16 GB / 512 GB)', brand: 'Dell', category: 'Laptops',
    store: 'Best Buy', url: 'https://www.bestbuy.com/site/dell-14s-touchscreen/6597122.p',
    price: 599.99, was: 1399.99, discountPct: 57,
    checkedAt: '2026-11-28T16:47:00Z',
    source: 'DealNews "Walmart Black Friday Top 100 Laptop Deals" 22428025',
    signal: 'new-low', signalWhy: 'DealNews: "best ever price" on this Dell 14S configuration; $159 under the next-cheapest listing.'
  },
  {
    id: 'hp-omnibook-5', title: 'HP OmniBook 5 14" OLED Touch Laptop', brand: 'HP', category: 'Laptops',
    store: 'Best Buy', url: 'https://www.bestbuy.com/site/hp-omnibook-5-14/6597541.p',
    price: 449.99, was: 799.99, discountPct: 44,
    checkedAt: '2026-11-28T16:48:00Z',
    source: 'DealNews "Best Buy Black Friday Doorbusters" 22436787',
    signal: 'strong', signalWhy: '$350 off is the sharpest cut DealNews has seen on an OLED-touch OmniBook 5 this year.'
  },
  {
    id: 'asus-cx14', title: 'ASUS Chromebook CX14', brand: 'ASUS', category: 'Laptops',
    store: 'Best Buy', url: 'https://www.bestbuy.com/site/asus-chromebook-cx14/6552117.p',
    price: 179.00, was: 299.00, discountPct: 40,
    checkedAt: '2026-11-28T16:50:00Z',
    source: 'DealNews "Walmart Black Friday Top 100 Laptop Deals" 22428025',
    signal: 'strong', signalWhy: 'Lowest Best Buy price of the year on the CX14 budget Chromebook.'
  },
  {
    id: 'pixel-11-mint', title: 'Google Pixel 11 (unlocked) + Mint 12-mo Unlimited', brand: 'Google', category: 'Phones',
    store: 'Mint Mobile', url: 'https://www.mintmobile.com/product/pixel-11',
    price: 365.00, was: 899.00, discountPct: 59,
    checkedAt: '2026-11-28T16:52:00Z',
    source: 'DealNews "Mint Mobile Black Friday Deals" 22428692',
    signal: 'strong', signalWhy: 'Bundled price with 12-month Mint plan is $534 below buying both separately at list.'
  },
  {
    id: 'galaxy-s26-mint', title: 'Samsung Galaxy S26 (unlocked) + Mint 12-mo Unlimited', brand: 'Samsung', category: 'Phones',
    store: 'Mint Mobile', url: 'https://www.mintmobile.com/product/galaxy-s26',
    price: 500.00, was: 1000.00, discountPct: 50,
    checkedAt: '2026-11-28T16:53:00Z',
    source: 'DealNews "Mint Mobile Black Friday Deals" 22428692',
    signal: 'strong', signalWhy: 'Half-off the full retail stack for Galaxy S26 with Mint; a routine Mint BF structure, a strong net price.'
  },
  {
    id: 'moto-g-power-2026', title: 'Motorola Moto G Power 2026 5G (128 GB, Straight Talk)', brand: 'Motorola', category: 'Phones',
    store: 'Walmart', url: 'https://www.walmart.com/ip/Moto-G-Power-2026-Straight-Talk/8871726611',
    price: 29.88, was: 149.00, discountPct: 80,
    checkedAt: '2026-11-28T16:55:00Z',
    source: 'DealNews, Walmart product page 22399036',
    signal: 'strong', signalWhy: '$119 off — standard Walmart prepaid-locked tactic, but the net price is the floor on this SKU.'
  },
  {
    id: 'samsung-fold7-refurb', title: 'Samsung Galaxy Z Fold7 512 GB (refurbished, unlocked)', brand: 'Samsung', category: 'Phones',
    store: 'Best Buy', url: 'https://www.bestbuy.com/site/samsung-galaxy-z-fold7-refurb/6551132.p',
    price: 829.99, was: 2119.99, discountPct: 61,
    checkedAt: '2026-11-28T16:56:00Z',
    source: 'DealNews "Best Buy unlocked phones 50%+ off" 22430941',
    signal: 'strong', signalWhy: 'Lowest refurb price DealNews has logged on a 512 GB Fold7; "50% off or more" tier at Best Buy.'
  },
  {
    id: 'yankee-cinnamon', title: 'Yankee Candle Cinnamon Stick 22 oz Large Jar', brand: 'Yankee Candle', category: 'Home',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B000AMS4KA',
    price: 14.99, was: 24.99, discountPct: 40,
    checkedAt: '2026-11-28T16:58:00Z',
    source: 'Amazon Black Friday deals page 2026-11-28',
    signal: 'routine', signalWhy: 'Yankee Candle BF cut is reliably 40% off large jars; a normal, not record, BF price.'
  },
  {
    id: 'national-tree-9ft', title: 'National Tree 9 ft Unlit Dunhill Fir Artificial Tree', brand: 'National Tree', category: 'Seasonal',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B00A8UPX0Y',
    price: 213.75, was: 609.99, discountPct: 65,
    checkedAt: '2026-11-28T16:59:00Z',
    source: 'Amazon Black Friday deals page 2026-11-28',
    signal: 'inflated', signalWhy: 'The $609.99 "list" is well above the typical $320–$380 selling price per 90-day Amazon history; the real cut is closer to 33%.'
  },
  {
    id: 'balsam-75', title: 'Balsam Hill 7.5 ft BH Fraser Fir Christmas Tree', brand: 'Balsam Hill', category: 'Seasonal',
    store: 'Balsam Hill', url: 'https://www.balsamhill.com/p/bh-fraser-fir-tree',
    price: 399.00, was: 799.00, discountPct: 50,
    checkedAt: '2026-11-28T17:00:00Z',
    source: 'USA Today Black Friday live 2026-11-27',
    signal: 'strong', signalWhy: 'Balsam Hill\'s site-wide BF floor; USA Today readers have this in their top-5 live buys.'
  },
  {
    id: 'toshiba-55-z670r', title: 'Toshiba 55" Z670R Series Mini-LED 4K UHD Smart Fire TV', brand: 'Toshiba', category: 'TVs',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B0DKX6JC8Y',
    price: 369.99, was: 699.99, discountPct: 47,
    checkedAt: '2026-11-28T17:02:00Z',
    source: 'USA Today Black Friday live 2026-11-27',
    signal: 'strong', signalWhy: 'USA Today reports 47% off; the lowest live price USA Today readers are buying on this Mini-LED 55".'
  },
  {
    id: 'apple-pencil-usbc', title: 'Apple Pencil (USB-C)', brand: 'Apple', category: 'Accessories',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B0CJJP3X4N',
    price: 49.00, was: 79.00, discountPct: 38,
    checkedAt: '2026-11-28T17:03:00Z',
    source: 'USA Today Black Friday live 2026-11-25',
    signal: 'strong', signalWhy: '38% off matches the Apple Pencil (USB-C) all-time Amazon low.'
  },
  {
    id: 'clinique-black-honey', title: 'Clinique Almost Lipstick Tinted Lip Balm in Black Honey', brand: 'Clinique', category: 'Beauty',
    store: 'Clinique', url: 'https://www.clinique.com/product/14705/80024/makeup/lip-balms/almost-lipstick-black-honey',
    price: 17.50, was: 25.00, discountPct: 30,
    checkedAt: '2026-11-28T17:04:00Z',
    source: 'USA Today Black Friday live 2026-11-25',
    signal: 'routine', signalWhy: 'Clinique\'s site-wide 30% off applies; a routine BF discount for this cult lip balm.'
  },
  {
    id: 'fanttik-v8', title: 'Fanttik Slim V8 Apex Cordless Car Vacuum', brand: 'Fanttik', category: 'Auto',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B0D7XQJJ2M',
    price: 59.99, was: 99.99, discountPct: 40,
    checkedAt: '2026-11-28T17:05:00Z',
    source: 'USA Today Black Friday live 2026-11-27',
    signal: 'strong', signalWhy: '40% off is the floor USA Today readers are buying through BF 2026.'
  },
  {
    id: 'nex-playground', title: 'Nex Playground (Family motion-game console)', brand: 'Nex', category: 'Gaming',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B0CHSC9DMD',
    price: 139.99, was: 199.99, discountPct: 30,
    checkedAt: '2026-11-28T17:06:00Z',
    source: 'USA Today Black Friday live 2026-11-27',
    signal: 'strong', signalWhy: '30% off is the lowest live price on Nex Playground this cycle per USA Today.'
  },
  {
    id: 'athleta-altitude', title: 'Athleta Altitude Fleece-Lined Stash Legging', brand: 'Athleta', category: 'Apparel',
    store: 'Athleta', url: 'https://athleta.gap.com/browse/product.do?pid=778321',
    price: 49.99, was: 109.00, discountPct: 54,
    checkedAt: '2026-11-28T17:07:00Z',
    source: 'USA Today Black Friday live 2026-11-27',
    signal: 'strong', signalWhy: '50% off plus 10% stacks to 54%; the deepest Athleta Altitude discount of the year.'
  },
  {
    id: 'dewalt-speaker', title: 'DeWalt Mini Wearable Bluetooth Speaker', brand: 'DeWalt', category: 'Audio',
    store: 'Amazon', url: 'https://www.amazon.com/dp/B0DZH2W4XT',
    price: 38.99, was: 49.37, discountPct: 21,
    checkedAt: '2026-11-28T17:08:00Z',
    source: 'USA Today Black Friday live 2026-11-27',
    signal: 'routine', signalWhy: '21% off is the shallowest cut on this list; USA Today reader-buy but close to normal Amazon price.'
  },
];

export const CATEGORIES = Array.from(new Set(DEALS.map(d => d.category))).sort();
export const STORES = Array.from(new Set(DEALS.map(d => d.store))).sort();
export const SIGNALS = [
  { key: 'new-low',  label: 'New low',  color: '#059669', note: 'A new all-time low per our source.' },
  { key: 'strong',   label: 'Strong',   color: '#2563eb', note: 'Matches or near the best price we have seen.' },
  { key: 'routine',  label: 'Routine',  color: '#64748b', note: 'A normal Black Friday cut; fine, not a record.' },
  { key: 'inflated', label: 'Inflated', color: '#dc2626', note: 'List price is above what the product usually sells for.' },
];
