// SEO for every page: titles, descriptions, structured data and the plain-HTML copy
// that crawlers read before JavaScript runs. Used by the app (per-route <head>) and by
// the build (vite.config.js writes it into each page's index.html).
import { PLANS, SOCIAL, FAQS, PRODUCTS, JOURNEY, FEATURES, FOUNDER, COFOUNDER, NEWS, CUSTOMERS, DINE, CUSTOM, TEMPLATES, STOREFRONT, PANVEL } from "../data/caratcloud.js";
import { TESTIMONIALS } from "../data/testimonials.js";
import { PHONE, PHONE_DISPLAY, EMAIL, SOCIALS } from "./site.js";
import { PRIVACY } from "../data/privacy.js";

export const SITE_URL = "https://caratcloud.in";
export const OG_IMAGE = "og-image.jpg";

export const PAGES = {
  "/": {
    title: "CaratCloud | Jewellery Software in Panvel & Navi Mumbai, Restaurant Software",
    description:
      "CaratCloud is a software company in Navi Mumbai. Jewellery billing software in Marathi, Hindi & English from ₹499/month, restaurant software from Jan 2027, and custom software.",
  },
  "/jewellery": {
    title: "Jewellery Billing Software in Marathi & Hindi | CaratCloud",
    description:
      "Jewellery shop software: scan a QR tag and the GST + HUID bill is ready in under a minute. Stock, saving schemes, dues, girvi and old gold. From ₹499 a month.",
    name: "CaratCloud Jewellery",
  },
  "/restaurant-software": {
    title: "Restaurant Billing Software, Launching Jan 2027 | CaratCloud Dine",
    description:
      "CaratCloud Dine: restaurant, hotel and café billing software with kitchen orders, stock and daily sales, in Marathi, Hindi or English. Launching January 2027. Join early access.",
    name: "Restaurant software",
  },
  "/custom-software": {
    title: "Custom Software Development in Navi Mumbai & Panvel | CaratCloud",
    description:
      "Custom software development for small businesses in Navi Mumbai and Panvel: business apps, websites and WhatsApp tools. We meet you, understand your needs, then send a quote.",
    name: "Custom software",
  },
  "/website-designs": {
    title: "15 Jewellery Shop Website Designs | CaratCloud",
    description: "See 15 ready website designs for jewellery shops, live. Your shop's own premium website with designs, live gold rate, Google Maps and WhatsApp, from ₹2,499 a month.",
    name: "Website designs",
  },
  "/jewellery-software-panvel": {
    title: "Jewellery Software in Panvel | Billing, GST & HUID | CaratCloud",
    description:
      "Jewellery billing software made in Panvel: GST + HUID bills in under a minute, stock, saving schemes, dues and girvi in Marathi, Hindi & English. Free demo at your shop. From ₹499/month.",
    name: "Jewellery software in Panvel",
  },
  "/founder": {
    title: "Shravan Kasar, Founder of CaratCloud | Software Developer, Navi Mumbai",
    description:
      "Shravan Kasar is the founder of CaratCloud, a software company in Panvel, Navi Mumbai: jewellery billing software, websites and social media for jewellers, and AI products.",
    name: "Founder",
  },
  "/co-founder": {
    title: "Shreyas Hawaldar, Co-founder of CaratCloud | Chief Marketing Officer",
    description:
      "Shreyas Hawaldar is the co-founder and CMO of CaratCloud, a software company in Panvel, Navi Mumbai. He looks after marketing and social media at CaratCloud.",
    name: "Co-founder",
  },
  "/privacy": {
    title: "Privacy Policy | CaratCloud",
    description: "How CaratCloud handles your data on caratcloud.in and in the CaratCloud software: what we collect, why, how long we keep it and your rights under India's DPDP Act, 2023.",
    name: "Privacy policy",
  },
};

const url = (base, path) => base.replace(/\/$/, "") + path;
const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

export const founderLinks = () =>
  [FOUNDER.portfolio, FOUNDER.linkedin, FOUNDER.github, FOUNDER.instagram, FOUNDER.youtube, FOUNDER.huggingface, FOUNDER.kaggle].filter(Boolean);

export function jsonLd(path, base = SITE_URL) {
  const person = {
    "@type": "Person",
    "@id": url(base, "/founder#person"),
    name: FOUNDER.name,
    givenName: "Shravan",
    familyName: "Kasar",
    jobTitle: "Founder",
    description: FOUNDER.bio,
    image: url(base, "/" + FOUNDER.photo),
    url: url(base, "/founder"),
    worksFor: { "@id": url(base, "/#org") },
    affiliation: { "@type": "CollegeOrUniversity", name: FOUNDER.college },
    homeLocation: { "@type": "Place", name: "Navi Mumbai, Maharashtra, India" },
    knowsAbout: ["Software development", "Artificial intelligence", "Jewellery billing software", "Full-stack web development", "Social media marketing"],
    sameAs: founderLinks(),
  };
  const coPerson = {
    "@type": "Person",
    "@id": url(base, "/co-founder#person"),
    name: COFOUNDER.name,
    givenName: "Shreyas",
    familyName: "Hawaldar",
    jobTitle: "Co-founder and Chief Marketing Officer",
    description: COFOUNDER.bio,
    image: url(base, "/" + COFOUNDER.photo),
    url: url(base, "/co-founder"),
    worksFor: { "@id": url(base, "/#org") },
    knowsAbout: ["Marketing", "Social media marketing"],
    sameAs: [COFOUNDER.linkedin, COFOUNDER.instagram].filter(Boolean),
  };
  const org = {
    "@type": "Organization",
    "@id": url(base, "/#org"),
    name: "CaratCloud",
    alternateName: ["Carat Cloud", "CaratCloud Jewellery Software", "caratcloud.in"],
    slogan: "Simple software for small Indian businesses, in their own language",
    description: "Software company in Panvel, Navi Mumbai building simple software for small Indian businesses: jewellery shop software, restaurant software and custom software.",
    knowsAbout: ["Jewellery billing software", "Jewellery ERP", "Restaurant billing software", "Custom software development", "Social media marketing for jewellers"],
    url: url(base, "/"),
    logo: { "@type": "ImageObject", "@id": url(base, "/#logo"), url: url(base, "/icon-512.png"), contentUrl: url(base, "/icon-512.png"), width: 512, height: 512, caption: "CaratCloud logo" },
    image: { "@id": url(base, "/#logo") },
    contactPoint: { "@type": "ContactPoint", contactType: "sales and support", telephone: `+91${PHONE}`, email: EMAIL, areaServed: "IN", availableLanguage: ["Marathi", "Hindi", "English"] },
    email: EMAIL,
    telephone: `+91${PHONE}`,
    foundingDate: "2025-08",
    sameAs: SOCIALS.filter((s) => s.href !== "#").map((s) => s.href),
    address: { "@type": "PostalAddress", addressLocality: "Panvel", addressRegion: "Maharashtra", addressCountry: "IN" },
    areaServed: [...PANVEL.areas.map((a) => ({ "@type": "Place", name: `${a}, Maharashtra` })), { "@type": "State", name: "Maharashtra" }],
    founder: [{ "@id": person["@id"] }, { "@id": coPerson["@id"] }],
  };
  const app = {
    "@type": "SoftwareApplication",
    "@id": url(base, "/jewellery#app"),
    name: "CaratCloud Jewellery",
    url: url(base, "/jewellery"),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Android, iOS, Windows",
    inLanguage: ["mr", "hi", "en"],
    description: PRODUCTS[0].text,
    publisher: { "@id": org["@id"] },
    offers: PLANS.map((p) => ({
      "@type": "Offer",
      name: `${p.name} plan (${p.logins})`,
      price: p.price,
      priceCurrency: "INR",
      priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "INR", unitText: "MONTH", valueAddedTaxIncluded: false },
    })),
  };
  const graph = [org, person, coPerson, { "@type": "WebSite", "@id": url(base, "/#site"), name: "CaratCloud", alternateName: ["Carat Cloud", "caratcloud.in"], url: url(base, "/"), inLanguage: "en-IN", publisher: { "@id": org["@id"] } }, app];

  if (path === "/") {
    graph.push({
      "@type": "Service",
      name: "Social media for jewellers",
      serviceType: "Social media management",
      provider: { "@id": org["@id"] },
      areaServed: "Navi Mumbai",
      offers: SOCIAL.map((s) => ({ "@type": "Offer", name: s.name, price: s.price, priceCurrency: "INR" })),
    });
    graph.push({
      "@type": "FAQPage",
      mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  } else {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: url(base, "/") },
        { "@type": "ListItem", position: 2, name: PAGES[path].name, item: url(base, path) },
      ],
    });
  }
  if (path === "/founder") {
    graph.push({
      "@type": "ProfilePage",
      "@id": url(base, "/founder#page"),
      url: url(base, "/founder"),
      name: PAGES[path].title,
      mainEntity: { "@id": person["@id"] },
      primaryImageOfPage: { "@type": "ImageObject", url: url(base, "/" + FOUNDER.photo), caption: `${FOUNDER.name}, founder of CaratCloud` },
      about: { "@id": person["@id"] },
      isPartOf: { "@id": url(base, "/#site") },
    });
  }
  if (path === "/co-founder") {
    graph.push({
      "@type": "ProfilePage",
      "@id": url(base, "/co-founder#page"),
      url: url(base, "/co-founder"),
      name: PAGES[path].title,
      mainEntity: { "@id": coPerson["@id"] },
      primaryImageOfPage: { "@type": "ImageObject", url: url(base, "/" + COFOUNDER.photo), caption: `${COFOUNDER.name}, co-founder of CaratCloud` },
      isPartOf: { "@id": url(base, "/#site") },
    });
  }
  if (path === "/custom-software") {
    graph.push({
      "@type": "Service",
      name: "Custom software development",
      serviceType: "Custom software development",
      provider: { "@id": org["@id"] },
      areaServed: ["Panvel", "Navi Mumbai", "India"],
      description: CUSTOM.services.map((s) => s.title).join(", "),
    });
  }
  if (path === "/jewellery-software-panvel") {
    graph.push({
      "@type": "Service",
      "@id": url(base, "/jewellery-software-panvel#service"),
      name: "Jewellery billing software in Panvel",
      serviceType: "Jewellery billing software",
      provider: { "@id": org["@id"] },
      isRelatedTo: { "@id": app["@id"] },
      areaServed: PANVEL.areas.map((a) => ({ "@type": "Place", name: `${a}, Maharashtra` })),
      offers: PLANS.map((p) => ({ "@type": "Offer", name: `${p.name} plan`, price: p.price, priceCurrency: "INR" })),
    });
  }
  const pageFaqs = { "/restaurant-software": DINE.faqs, "/custom-software": CUSTOM.faqs, "/jewellery-software-panvel": PANVEL.faqs }[path];
  if (pageFaqs) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: pageFaqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const plansHtml = () =>
  `<h2>Prices</h2><ul>${PLANS.map((p) => `<li><strong>${esc(p.name)}</strong>: ${inr(p.price)} a month, ${esc(p.logins)}. ${esc(p.items.join(", "))}.</li>`).join("")}</ul>` +
  `<p>Social media for jewellers: ${SOCIAL.map((s) => `${esc(s.name)} ${inr(s.price)} a month (${esc(s.items.join(", "))})`).join("; ")}. Taxes extra.</p>`;

const contactHtml = () =>
  `<p>Book a free demo: call or WhatsApp <a href="tel:+91${PHONE}">${PHONE_DISPLAY}</a> or email <a href="mailto:${EMAIL}">${EMAIL}</a>. Panvel, Navi Mumbai, Maharashtra.</p>`;

// Plain copy of the page inside #root. React replaces it on load; crawlers and
// AI tools that do not run JavaScript read this instead of an empty div.
const faqHtml = (faqs) => `<h2>Questions</h2><dl>${faqs.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join("")}</dl>`;
const cardsHtml = (h, cards) => `<h2>${h}</h2><ul>${cards.map((c) => `<li><strong>${esc(c.title)}</strong>: ${esc(c.text)}</li>`).join("")}</ul>`;

export function fallbackHtml(path) {
  if (path === "/jewellery-software-panvel") {
    return (
      `<main><h1>Jewellery software in Panvel</h1><p>CaratCloud is jewellery billing software from Panvel for jewellers in ${PANVEL.areas.join(", ")}. GST + HUID bills in under a minute, stock, saving schemes, dues and girvi, in Marathi, Hindi or English. Free demo at your shop, local support, from ${inr(PLANS[0].price)} a month.</p>` +
      cardsHtml("Why Panvel jewellers choose CaratCloud", PANVEL.reasons) +
      `<h2>How it starts</h2><ol>${PANVEL.steps.map((s) => `<li><strong>${esc(s.title)}</strong>. ${esc(s.text)}</li>`).join("")}</ol>` +
      `<h2>What local jewellers say</h2>${TESTIMONIALS.map((t) => `<blockquote><p>${esc(t.quote)}</p><footer>${esc(t.person)}, ${esc(t.role)}, ${esc(t.shop)}, ${esc(t.place)}</footer></blockquote>`).join("")}` +
      plansHtml() + faqHtml(PANVEL.faqs) + contactHtml() +
      `<p><a href="/jewellery">CaratCloud Jewellery features</a> · <a href="/">CaratCloud home</a></p></main>`
    );
  }
  if (path === "/founder") {
    return (
      `<main><h1>${esc(FOUNDER.name)}, founder of CaratCloud</h1><img src="/${FOUNDER.photo}" alt="${esc(FOUNDER.name)}, founder of CaratCloud" width="300" height="400" /><p>${esc(FOUNDER.bio)}</p>` +
      FOUNDER.about.map((a) => `<p>${esc(a)}</p>`).join("") +
      `<h2>Vision</h2><p>${esc(FOUNDER.vision)}</p><h2>Mission</h2><ul>${FOUNDER.mission.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>` +
      `<h2>Find Shravan online</h2><ul>${founderLinks().map((l) => `<li><a href="${l}">${esc(l)}</a></li>`).join("")}</ul>` +
      contactHtml() + `<p><a href="/">CaratCloud home</a></p></main>`
    );
  }
  if (path === "/co-founder") {
    return (
      `<main><h1>${esc(COFOUNDER.name)}, co-founder of CaratCloud</h1><img src="/${COFOUNDER.photo}" alt="${esc(COFOUNDER.name)}, co-founder of CaratCloud" width="300" height="400" /><p>${esc(COFOUNDER.bio)}</p>` +
      COFOUNDER.about.map((a) => `<p>${esc(a)}</p>`).join("") +
      `<p><a href="${COFOUNDER.linkedin}">${esc(COFOUNDER.name)} on LinkedIn</a></p><p><a href="/founder">Founder: ${esc(FOUNDER.name)}</a></p>` +
      contactHtml() + `<p><a href="/">CaratCloud home</a></p></main>`
    );
  }
  if (path === "/website-designs") {
    return (
      `<main><h1>All ${TEMPLATES.length} website designs for jewellers</h1><p>Your shop's own premium website, from ${inr(STOREFRONT.price)} a month. ${esc(STOREFRONT.points.join(". "))}.</p>` +
      `<ul>${TEMPLATES.map((t) => `<li><a href="${t.url}">${t.n} ${esc(t.name)}</a>: ${esc(t.style)}</li>`).join("")}</ul>` +
      contactHtml() + `<p><a href="/">CaratCloud home</a></p></main>`
    );
  }
  if (path === "/privacy") {
    return (
      `<main><h1>CaratCloud privacy policy</h1><p>Last updated: ${esc(PRIVACY.updated)}</p><p>${esc(PRIVACY.intro)}</p>` +
      PRIVACY.sections.map(([t, ps]) => `<h2>${esc(t)}</h2><ul>${ps.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`).join("") +
      `<p><a href="/">CaratCloud home</a></p></main>`
    );
  }
  if (path === "/restaurant-software") {
    return (
      `<main><h1>Restaurant software, as simple as your menu</h1>` +
      `<p>CaratCloud Dine is billing software for restaurants, hotels and cafés, in Marathi, Hindi or English. It launches in ${DINE.launch}.</p>` +
      cardsHtml("Coming in January 2027: what we are building", DINE.features) + faqHtml(DINE.faqs) + contactHtml() + `<p><a href="/">CaratCloud home</a></p></main>`
    );
  }
  if (path === "/custom-software") {
    return (
      `<main><h1>Custom software made for your business</h1>` +
      `<p>CaratCloud is a software company in Panvel, Navi Mumbai. We build apps and websites around the way your business already works, and support you after launch. To start, reach out on WhatsApp: we meet you, listen to your requirements and then send you a quote.</p>` +
      cardsHtml("What we can build", CUSTOM.services) + `<h2>How we work</h2><ol>${CUSTOM.steps.map((s) => `<li><strong>${esc(s.title)}</strong>. ${esc(s.text)}</li>`).join("")}</ol>` +
      faqHtml(CUSTOM.faqs) + contactHtml() + `<p><a href="/">CaratCloud home</a></p></main>`
    );
  }
  if (path === "/jewellery") {
    return (
      `<main><h1>CaratCloud Jewellery: your whole shop, on one app</h1>` +
      `<p>Bills, stock, saving schemes, dues and girvi for jewellery shops. Scan a tag and the bill is ready in under a minute, in Marathi, Hindi or English, on the phone you already have.</p>` +
      `<h2>How it works</h2><ol>${JOURNEY.map((j) => `<li><strong>${esc(j.title)}</strong>. ${esc(j.text)}</li>`).join("")}</ol>` +
      `<h2>Features</h2><ul>${FEATURES.map((f) => `<li><strong>${esc(f.title)}</strong>: ${esc(f.text)}</li>`).join("")}</ul>` +
      plansHtml() + contactHtml() + `<p><a href="/">CaratCloud home</a></p></main>`
    );
  }
  return (
    `<main><h1>Your shop runs on software, not on notebooks</h1>` +
    `<p>CaratCloud is a software company in Panvel, Navi Mumbai, making simple software for small Indian businesses in their own language. Now serving ${CUSTOMERS} customers.</p>` +
    `<h2>${esc(NEWS.title)}</h2><p>${esc(NEWS.text)}</p>` +
    `<h2>CaratCloud Jewellery: jewellery shop software</h2><p>${esc(PRODUCTS[0].text)} <a href="/jewellery">See CaratCloud Jewellery</a> · <a href="/jewellery-software-panvel">Jewellery software in Panvel</a></p>` +
    `<h2>CaratCloud Dine: restaurant software</h2><p>${esc(PRODUCTS[1].text)} <a href="/restaurant-software">Restaurant software</a></p>` +
    `<h2>Custom software</h2><p>Need software made for your own business? We design, build and support apps and websites. <a href="/custom-software">Custom software development</a></p>` +
    plansHtml() + faqHtml(FAQS) +
    `<h2>Founder</h2><p><a href="/founder">${esc(FOUNDER.name)}</a>, ${esc(FOUNDER.role)}. ${esc(FOUNDER.since)}.</p>` +
    `<p><a href="/co-founder">${esc(COFOUNDER.name)}</a>, ${esc(COFOUNDER.role)}.</p>` +
    contactHtml() + `</main>`
  );
}

// <head> tags for one page, written at build time
export function headHtml(path, base = SITE_URL) {
  const p = PAGES[path];
  const canonical = url(base, path);
  const who = { "/founder": [FOUNDER, "founder"], "/co-founder": [COFOUNDER, "co-founder"] }[path];
  const founder = Boolean(who);
  const img = url(base, "/" + (who ? who[0].photo : OG_IMAGE));
  return [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:site_name" content="CaratCloud" />`,
    `<meta property="og:type" content="${founder ? "profile" : "website"}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:width" content="${founder ? 800 : 1200}" />`,
    `<meta property="og:image:height" content="${founder ? 1067 : 630}" />`,
    `<meta property="og:image:alt" content="${who ? `${who[0].name}, ${who[1]} of CaratCloud` : "CaratCloud jewellery billing software"}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(p.title)}" />`,
    `<meta name="twitter:description" content="${esc(p.description)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd(path, base)).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
}

export const robotsTxt = (base = SITE_URL) => `User-agent: *\nAllow: /\n\nSitemap: ${url(base, "/sitemap.xml")}\n`;

const SITEMAP_IMAGES = { "/": ["/icon-512.png", "/" + OG_IMAGE], "/founder": ["/" + FOUNDER.photo], "/co-founder": ["/" + COFOUNDER.photo], "/jewellery-software-panvel": ["/img/app/dashboard_mr.webp"] };

export const sitemapXml = (base = SITE_URL, lastmod = new Date().toISOString().slice(0, 10)) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
  Object.keys(PAGES).map((p) => `  <url><loc>${url(base, p)}</loc><lastmod>${lastmod}</lastmod>${(SITEMAP_IMAGES[p] || []).map((i) => `<image:image><image:loc>${url(base, i)}</image:loc></image:image>`).join("")}</url>`).join("\n") +
  `\n</urlset>\n`;

export const llmsTxt = (base = SITE_URL) =>
  `# CaratCloud\n\n> Software company in Panvel, Navi Mumbai, building simple software for small Indian businesses in Marathi, Hindi and English. ` +
  `Live product: CaratCloud Jewellery (billing, stock, saving schemes, dues and girvi for jewellery shops). ` +
  `Next: CaratCloud Dine, restaurant software launching ${DINE.launch}. Also builds custom software.\n\n` +
  `## Pages\n\n- [Home](${url(base, "/")}): products, prices, founder and FAQ\n- [CaratCloud Jewellery](${url(base, "/jewellery")}): jewellery billing software, step by step\n` +
  `- [Restaurant software](${url(base, "/restaurant-software")}): CaratCloud Dine, launching ${DINE.launch}\n- [Custom software](${url(base, "/custom-software")}): apps and websites built for your business\n` +
  `- [Jewellery software in Panvel](${url(base, "/jewellery-software-panvel")}): local demo, setup and support for jewellers in Panvel and Navi Mumbai\n- [Website designs](${url(base, "/website-designs")}): 15 website designs for jewellery shops\n- [Founder](${url(base, "/founder")}): ${FOUNDER.name}, founder of CaratCloud\n- [Co-founder](${url(base, "/co-founder")}): ${COFOUNDER.name}, co-founder and CMO of CaratCloud\n\n## News\n\n- ${NEWS.title}. ${NEWS.text}\n- Now serving ${CUSTOMERS} customers.\n\n` +
  `## Prices (monthly, taxes extra)\n\n${PLANS.map((p) => `- ${p.name}: ${inr(p.price)} (${p.logins})`).join("\n")}\n` +
  `${SOCIAL.map((s) => `- ${s.name} social media package: ${inr(s.price)}`).join("\n")}\n\n` +
  `## Contact\n\n- Phone / WhatsApp: ${PHONE_DISPLAY}\n- Email: ${EMAIL}\n- Founder: ${FOUNDER.name} (${FOUNDER.portfolio})\n`;
