// All site copy and prices in one place. Prices follow the CaratCloud price list (taxes extra).
import {
  ScanLine, Coins, Send, PiggyBank, ClipboardCheck, Wallet, WifiOff, Languages, Tags, Users, FileSpreadsheet,
  Landmark, PackageCheck, Scale, ShieldCheck, Printer, Presentation, Store, GraduationCap, LifeBuoy,
  Camera, Clapperboard, CalendarHeart, Gem, UtensilsCrossed, Code2, Receipt, ChefHat, Smartphone, Globe, MessagesSquare,
} from "lucide-react";

export const PRODUCTS = [
  {
    key: "jewellery", status: "live", icon: Gem, to: "/jewellery",
    tag: "For jewellery shops", name: "CaratCloud", accent: "Jewellery",
    text: "Billing, stock, saving schemes, dues and girvi in one simple app, in Marathi, Hindi or English. Works on any phone, tablet or computer, even without internet.",
    points: ["Bill in under a minute", "GST + HUID ready", "WhatsApp bills & passbooks"],
    img: "img/app/dashboard_en.webp",
  },
  {
    key: "dine", status: "soon", when: "Launching January 2027", icon: UtensilsCrossed, to: "/restaurant-software",
    tag: "For restaurants, hotels & cafés", name: "CaratCloud", accent: "Dine",
    text: "Restaurant billing software for food businesses, launching in January 2027. Join the early-access list and we will set you up first.",
  },
];

// Numbered walk-through of the jewellery app (each step shows a real screen)
export const JOURNEY = [
  { icon: ScanLine, title: "Scan the tag, the bill fills itself", img: "bill_items",
    text: "Print a QR label for every piece. Scan it with the phone camera and the weight, purity, today's rate, making charge (% or ₹ per gram), GST and HUID are filled in. No separate scanner machine." },
  { icon: Coins, title: "Old gold, cash and UPI in one bill", img: "bill_bottom",
    text: "Take old gold in exchange, split the payment across cash, UPI and card, and save any balance with a due date. It all goes on one GST bill or estimate." },
  { icon: Send, title: "Print it, or send it on WhatsApp", img: "billview",
    text: "Print two copies on A4 or thermal paper with your shop's name and GSTIN, or send the bill as a PDF to the customer's WhatsApp in one tap." },
  { icon: PiggyBank, title: "Saving schemes without the notebook", img: "scheme_detail",
    text: "Open unlimited schemes. Every instalment is saved, and the customer gets a PIN-protected passbook link on WhatsApp, with reminders for the next payment." },
  { icon: ClipboardCheck, title: "Stock you can trust", img: "stock",
    text: "Live stock in pieces and grams. Import your old stock from Excel, then scan every piece in a stock check to see exactly what is missing." },
  { icon: Landmark, title: "Girvi, orders and old gold stock", img: "girvi",
    text: "Pledge loans with interest worked out, custom orders with a locked rate, and an old gold register, in the Plus plan." },
];

export const FEATURES = [
  { icon: WifiOff, title: "Works without internet", text: "Billing, scanning and printing keep going. Everything syncs when you are back online." },
  { icon: Languages, title: "Marathi, Hindi, English", text: "Switch the whole app and the bills to your language in one tap." },
  { icon: Wallet, title: "Dues with due dates", text: "Every rupee owed, with a polite WhatsApp reminder in one tap." },
  { icon: Tags, title: "QR & barcode labels", text: "Print labels for every piece and scan them with the phone camera." },
  { icon: Users, title: "Staff logins", text: "Give staff their own login. The owner decides who can do what." },
  { icon: FileSpreadsheet, title: "Ready for your CA", text: "Audit reports, GSTR-1 and Tally files when your CA asks." },
  { icon: ShieldCheck, title: "Your data stays private", text: "Each shop's data is kept separate and bills are locked once saved." },
  { icon: Printer, title: "Bills with your branding", text: "Your shop name, logo and GSTIN on every bill, in two copies." },
];

export const PLANS = [
  { name: "Starter", price: 499, logins: "1 login", yearly: 5988, free: null,
    items: ["GST bills & estimates, print + WhatsApp PDF", "QR tag scan: weight, rate, making, GST, HUID", "Old gold + cash + UPI + card in one bill", "Live stock, customers and dues", "Unlimited saving schemes + WhatsApp passbook", "Works offline · Marathi / Hindi / English"] },
  { name: "Standard", price: 799, logins: "3 logins", yearly: 8789, free: "1 month free", popular: true, includes: "Everything in Starter, plus",
    items: ["Returns & credit notes", "Import old stock from Excel", "Stock check: see what is missing", "Audit reports and copies for your CA", "Yearly sales report", "Staff logins with permissions"] },
  { name: "Plus", price: 1299, logins: "8 logins", yearly: 12990, free: "2 months free", includes: "Everything in Standard, plus",
    items: ["Order booking with rate lock", "Girvi with interest worked out", "Old gold stock register", "Gram saving schemes", "GSTR-1 and Tally files", "Priority support"] },
];

export const SOCIAL = [
  { name: "Social Basic", price: 3499, items: ["1 shoot a week at your shop for post photos", "6 reels a month", "We set up the shoot, edit and post"] },
  { name: "Social Plus", price: 5499, popular: true, includes: "Everything in Social Basic, plus",
    items: ["Daily gold rate post", "2 shoots a week", "12 reels a month"] },
];

export const COMBO = { a: "Social Basic", ap: 3499, b: "Standard software", bp: 799, total: 4000 };

export const SERVICES = [
  { icon: Gem, title: "Jewellery shop software", text: "CaratCloud Jewellery: billing, stock, schemes, dues and girvi in one app.", to: "/jewellery", cta: "See the app" },
  { icon: Camera, title: "Social media for jewellers", text: "We come to your shop, shoot your jewellery, edit reels and post them for you.", hash: "plans", cta: "See packages" },
  { icon: Code2, title: "Custom software", text: "Need software made for your own business? We design, build and support it, from billing apps to websites.", to: "/custom-software", cta: "Tell us your idea" },
];

export const STEPS = [
  { icon: Presentation, title: "Free demo", text: "We show you the app on your own phone, with your kind of bills." },
  { icon: Store, title: "Setup at your counter", text: "We add your shop details, rates and stock, and design your bill." },
  { icon: GraduationCap, title: "Staff training", text: "Your staff learn billing, schemes and dues, hands-on, in your language." },
  { icon: LifeBuoy, title: "Local support", text: "Support on call and in person in Panvel and Navi Mumbai, with regular updates." },
];

export const SOCIAL_STEPS = [
  { icon: Camera, title: "Shoot at your shop", text: "Real jewellery, real counter, your own staff." },
  { icon: Clapperboard, title: "Edit & post", text: "Reels and posts with Marathi + English captions." },
  { icon: CalendarHeart, title: "Festival planning", text: "Dhanteras, Akshaya Tritiya and wedding season planned ahead." },
];

export const WHY_ROWS = [
  ["Made for Indian jewellers: GST, HUID, old gold, girvi", "Generic billing, needs workarounds"],
  ["Marathi, Hindi and English, for you and your staff", "English only"],
  ["Works offline, on any phone, tablet or computer", "Needs internet or one fixed PC"],
  ["From ₹499 a month, no big upfront cost", "Large one-time price plus yearly charges"],
  ["Unlimited saving schemes with WhatsApp passbooks", "Schemes in a separate notebook"],
  ["Setup and training in person, at your shop", "Phone or email support only"],
  ["Software and social media from one place", "Separate vendor and agency"],
];

export const FAQS = [
  ["Do I need to buy a computer or a scanner?", "No. CaratCloud runs on the phone, tablet or computer you already have. The phone camera scans the QR labels, so no scanner machine is needed."],
  ["Does it work without internet?", "Yes. Billing, scanning and printing keep working when the internet is down, and everything syncs on its own once you are back online."],
  ["Which languages does it support?", "Marathi, Hindi and English. You and each staff member can pick a language, and bills can be printed in it too."],
  ["Which plan should I choose?", "Starter is enough for a small counter. Standard adds returns, stock checks, CA reports and staff logins. Plus adds orders, girvi, old gold stock, gram schemes and Tally files. You can move up any time."],
  ["Is there a discount for paying yearly?", "Yes. Standard paid yearly is ₹8,789 (1 month free) and Plus paid yearly is ₹12,990 (2 months free). Taxes are extra."],
  ["Is my data safe and private?", "Each shop's data is kept separate from every other shop. Staff only see what the owner allows, and bills are locked once saved."],
  ["What do the social media packages include?", "Social Basic (₹3,499 a month) gives one shoot a week and 6 reels a month. Social Plus (₹5,499 a month) adds a daily gold rate post, two shoots a week and 12 reels a month. We shoot, edit and post for you."],
  ["Is there a referral offer?", "Yes. Refer another jewellery shop, and when they start using CaratCloud, you get one month of your software plan free. There is no limit on referrals."],
  ["Do you make software for restaurants, hotels or cafés?", "Yes. CaratCloud Dine, our restaurant software, launches in January 2027. Message us on WhatsApp to join the early-access list."],
  ["Can you build custom software for my business?", "Yes. Message us on WhatsApp: we meet you, listen to your requirements and then send you a quote. No work starts until you are happy with the quote."],
];

export const ROADMAP = [
  { when: "Live now", title: "CaratCloud Jewellery", text: "Billing, stock, schemes, dues and girvi for jewellery shops.", live: true },
  { when: "Live now", title: "Social media for jewellers", text: "Shoots, reels and posts done for the shop.", live: true },
  { when: "January 2027", title: "CaratCloud Dine", text: "Restaurant software for restaurants, hotels and cafés." },
  { when: "Next", title: "More local businesses", text: "The same simple software for more shops across India." },
];

export const FOUNDER = {
  name: "Shravan Kasar",
  role: "Founder, CaratCloud",
  photo: "img/founder.jpg",
  since: "Founded August 2025 · Navi Mumbai",
  linkedin: "https://www.linkedin.com/in/shravan-kasar-2445962a9",
  portfolio: "https://shravankasar.vercel.app",
  github: "https://github.com/shravankasar37",
  huggingface: "https://huggingface.co/shravan37",
  kaggle: "https://www.kaggle.com/shravankasar37",
  // personal profiles: add the links when ready and they flow into the founder page + schema
  instagram: "",
  youtube: "",
  headline: "Founder of CaratCloud · Software developer & AI engineer · Navi Mumbai",
  bio: "Shravan Kasar is the founder of CaratCloud, a software company in Panvel, Navi Mumbai. He builds billing software for jewellery shops, websites and social media for jewellers, and AI products. He studies B.Tech Information Technology at Pillai College of Engineering.",
  college: "Pillai College of Engineering",
  about: [
    "I'm a B.Tech Information Technology student at Pillai College of Engineering, and I started CaratCloud in August 2025.",
    "Talking to jewellers around Panvel, I kept hearing the same thing: software is too complicated, it's only in English, and it costs too much up front. So bills, schemes and dues stayed in notebooks.",
    "I built CaratCloud to be the opposite: scan a tag and the bill is ready, in Marathi, Hindi or English, on the phone you already own. I design it, build it, set it up at the counter and support every shop myself.",
  ],
  vision: "Every small business in India runs on simple software, in its own language.",
  mission: [
    "Build software a shop owner can learn in one day.",
    "Keep it affordable: a small monthly price, no big upfront cost.",
    "Work in Marathi, Hindi and English, online or offline.",
    "Stay local: set up and support every shop in person.",
  ],
};

export const COFOUNDER = {
  name: "Shreyas Hawaldar",
  role: "Co-founder & CMO, CaratCloud",
  photo: "img/co-founder.jpg",
  linkedin: "https://www.linkedin.com/in/shreyas-hawaldar-00a50a370",
  instagram: "",
  headline: "Co-founder & Chief Marketing Officer of CaratCloud",
  bio: "Shreyas Hawaldar is the co-founder and CMO of CaratCloud, a software company in Panvel, Navi Mumbai. He looks after marketing and social media at CaratCloud.",
  about: [
    "Shreyas Hawaldar is the co-founder and Chief Marketing Officer of CaratCloud.",
    "He looks after marketing and social media: how CaratCloud reaches shop owners, and how the shops we work with show up online.",
    "CaratCloud builds simple software for small Indian businesses in Marathi, Hindi and English, and helps them with their website and social media too.",
  ],
};

export const CUSTOMERS = "10+";

export const NEWS = {
  eyebrow: "News",
  title: "CaratCloud is now in real estate",
  text: "After jewellery shops, we have started working in real estate. We are now serving our first real estate client, AKROCLOUD.",
};

export const REFERRAL = {
  title: "Refer a jeweller, get a month free",
  text: "When a shop you refer starts using CaratCloud, you get one month of your software plan free. Refer as many shops as you like.",
};

// Restaurant software page (CaratCloud Dine, launching January 2027)
export const DINE = {
  launch: "January 2027",
  features: [
    { icon: Receipt, title: "Fast GST billing", text: "Bill a table or a parcel in seconds, print on thermal paper or send the bill on WhatsApp." },
    { icon: ChefHat, title: "Kitchen orders", text: "Orders go from the counter or the waiter's phone straight to the kitchen, so nothing is missed." },
    { icon: Languages, title: "Marathi, Hindi, English", text: "Menu, staff screens and bills in the language your team speaks." },
    { icon: WifiOff, title: "Works without internet", text: "Keep billing during a net cut. Everything syncs when you are back online." },
    { icon: PackageCheck, title: "Stock and daily sales", text: "See what sold today, what is running low and how much cash and UPI came in." },
    { icon: Smartphone, title: "Any phone or tablet", text: "Runs on the phones and tablets you already have. No costly machine to buy." },
  ],
  faqs: [
    ["When does CaratCloud Dine launch?", "In January 2027. Restaurants on the early-access list are set up first, with setup and training at your counter."],
    ["Who is it for?", "Restaurants, hotels, cafés, dhabas and cloud kitchens, starting in Panvel and Navi Mumbai."],
    ["What will it cost?", "A simple monthly price with no big upfront cost, like CaratCloud Jewellery. We will share the plans before launch."],
    ["How do I join the early-access list?", "Message us on WhatsApp with your restaurant's name and area. We will call you before launch."],
  ],
};

// Custom software page
export const CUSTOM = {
  services: [
    { icon: Smartphone, title: "Business apps", text: "Billing, stock, booking or staff apps made around the way your business already works." },
    { icon: Globe, title: "Websites", text: "Fast, mobile-friendly websites that show up on Google and bring enquiries to WhatsApp." },
    { icon: MessagesSquare, title: "WhatsApp and online tools", text: "Order forms, reminders and customer links that save your staff time every day." },
    { icon: LifeBuoy, title: "Support after launch", text: "We stay with you after launch: fixes, updates and help for your staff." },
  ],
  steps: [
    { icon: MessagesSquare, title: "Reach out", text: "Message or call us on WhatsApp and tell us a little about your business." },
    { icon: Store, title: "We meet you", text: "We visit your business or talk on a call, and listen to what you need and how you work today." },
    { icon: Presentation, title: "You get a quote", text: "We send a quote for exactly what you need. No work starts until you are happy with it." },
    { icon: Code2, title: "Build, launch, support", text: "We build it, show you working screens as we go, train your staff and keep supporting it." },
  ],
  faqs: [
    ["What kind of software do you build?", "Apps and websites for small and growing businesses: billing, stock, bookings, customer records, and websites that bring enquiries."],
    ["How much does custom software cost?", "Every project is different, so there is no fixed price list. First we meet you, listen to your requirements and then send you a quote for exactly what you need."],
    ["Do you work only in Navi Mumbai?", "We are based in Panvel, Navi Mumbai and meet local clients in person. We also work with businesses anywhere in India online."],
    ["Will the software be in Marathi or Hindi?", "Yes, if you want. We build in Marathi, Hindi and English."],
  ],
};

// Premium storefront website: 15 live templates (hosted on caratcloud-templates.vercel.app)
export const TEMPLATE_BASE = "https://caratcloud-templates.vercel.app";
export const TEMPLATES = [
  ["t01-maison", "Maison", "Clean luxury, search-first"],
  ["t02-pearl", "Pearl", "Online catalogue with filters"],
  ["t03-rani", "Rani", "Royal maroon and gold"],
  ["t04-showroom", "Showroom", "A walk through your shop"],
  ["t05-deco", "Emerald Deco", "Art-deco emerald luxury"],
  ["t06-blush", "Blush", "Light, daily-wear gold"],
  ["t07-bento", "Bento", "Modern grid with live gold rate"],
  ["t08-split", "Split", "Editorial split screen"],
  ["t09-vivaah", "Vivaah Bridal", "Made for wedding shopping"],
  ["t10-marigold", "Marigold", "Festive and gifting"],
  ["t11-gallery", "Gallery", "Minimal, art-gallery style"],
  ["t12-sapphire", "Sapphire", "Dark and premium, for diamonds"],
  ["t13-bold", "Bold", "Big type, fashion-forward"],
  ["t14-heritage", "Heritage", "Family legacy, classic print look"],
  ["t15-cinematic", "Cinematic", "Dark, story-led showcase"],
].map(([slug, name, style], i) => ({ slug, name, style, n: String(i + 1).padStart(2, "0"), url: `${TEMPLATE_BASE}/${slug}/` }));

export const STOREFRONT = {
  price: 2499,
  points: ["Your shop's own premium website", "Show your designs online, with prices on WhatsApp", "Live gold rate, Google Maps and WhatsApp chat", "Choose any of 15 designs, made in your shop's name"],
};

// Special offers (Social Plus 5,499 + Standard 799 = 6,298 → 5,699)
export const MEGA_COMBO = { a: "Social Plus", ap: 5499, b: "Standard", bp: 799, total: 5699, gift: "FREE premium storefront website" };

// /jewellery-software-panvel: local page for jewellers in Panvel and nearby
export const PANVEL = {
  areas: ["Panvel", "New Panvel", "Kamothe", "Kharghar", "Kalamboli", "Khandeshwar", "Taloja", "Ulwe", "Karanjade", "Navi Mumbai"],
  reasons: [
    { icon: Store, title: "We come to your shop", text: "We are based in Panvel. We give the demo at your counter, set the software up there and train your staff in person." },
    { icon: LifeBuoy, title: "Support within 1 hour", text: "Call or WhatsApp us with any problem and we help online within an hour. If a shop visit is needed, we come within 24 hours." },
    { icon: Languages, title: "Marathi, Hindi or English", text: "Bills, reports and the whole app work in the language your staff are comfortable with." },
    { icon: ScanLine, title: "Bill in under a minute", text: "Scan the QR tag and weight, rate, making, GST and HUID fill in by themselves. Share the bill as a WhatsApp PDF." },
    { icon: PiggyBank, title: "Schemes, dues and girvi", text: "Saving schemes with a WhatsApp passbook, customer dues, girvi with interest, and old gold, all in one app." },
    { icon: Smartphone, title: "Phone, tablet or laptop", text: "Use the phone you already have. Works offline at the counter and syncs when the internet is back." },
  ],
  steps: [
    { title: "Message us", text: "Send a WhatsApp or call. We fix a time that suits your shop." },
    { title: "Free demo at your shop", text: "We show the software with your own designs and prices." },
    { title: "Setup and training", text: "We add your stock, print QR tags and train your staff." },
    { title: "Support every day", text: "Help on call and WhatsApp within an hour, and visits when needed." },
  ],
  faqs: [
    ["Which is the best jewellery billing software in Panvel?", "Choose software that is simple for your staff, works in Marathi or Hindi, and has someone local to support you. CaratCloud is made in Panvel: we give the demo at your shop, set it up in person and answer support calls within an hour. Plans start at ₹499 a month."],
    ["Do you give a free demo in Panvel?", "Yes. We come to your shop in Panvel, New Panvel, Kamothe, Kharghar, Kalamboli, Taloja or nearby areas and show the software for free, with no commitment."],
    ["Which jewellery shops in the Panvel area use CaratCloud?", "Jewellery shops around Panvel use CaratCloud every day, including New Hareshwar Jewellers (Chavan Bandhu) in Kamothe and RJ Gold in Taloja."],
    ["How much does jewellery software cost?", "CaratCloud costs ₹499 a month (Starter, 1 login), ₹799 a month (Standard, 3 logins) or ₹1,299 a month (Plus, 8 logins). Taxes extra. There is no big upfront payment."],
    ["Does it handle GST and HUID?", "Yes. Every bill has GST worked out and the HUID printed. You also get GST reports and copies for your CA."],
    ["Can I use it without internet?", "Yes. Billing works offline and everything syncs when the internet is back."],
  ],
};
