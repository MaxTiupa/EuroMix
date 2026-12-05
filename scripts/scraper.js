// Scrapes all sections of the EuroMix Bazar ChoiceQR store (store info, contacts,
// sections, sub-categories, products) into backend/src/data/store-data.json.
// Usage: npm run scraper   (or: node scripts/scraper.js [output.json])
// No dependencies — uses Node 18+ built-in fetch.
const fs = require('fs');
const path = require('path');

const OUTPUT = process.argv[2] || path.join(__dirname, '..', 'backend', 'src', 'data', 'store-data.json');

const BASE = 'https://euromixbazar.choiceqr.com/delivery/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();

async function getPage(hurl) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(BASE + hurl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const html = await res.text();
      const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
      if (!m) throw new Error('no __NEXT_DATA__');
      return JSON.parse(m[1]).props.app;
    } catch (e) {
      console.error(`  ${hurl} attempt ${attempt} failed: ${e.message}`);
      await sleep(2000 * attempt);
    }
  }
  throw new Error('Giving up on ' + hurl);
}

(async () => {
  const first = await getPage('section:frozen');
  const p = first.place;
  const ci = p.contactInfo;
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const store = {
    name: p.name,
    type: p.type,
    description: clean(p.companyDescription),
    phone: ci.phone ? '+45 ' + ci.phone : '',
    email: ci.email || '',
    address: ci.address?.prediction || '',
    city: ci.address?.city || '',
    postalCode: ci.address?.postalCode || '',
    country: ci.address?.country || '',
    coordinates: ci.address?.location?.coordinates
      ? { lng: ci.address.location.coordinates[0], lat: ci.address.location.coordinates[1] }
      : null,
    socials: {
      facebook: ci.socialNetworks?.fb || '',
      instagram: ci.socialNetworks?.instagram || '',
      google: ci.socialNetworks?.google || '',
    },
    currency: p.currency,
    workHours: (p.workTimeAll || []).map((w) => ({
      day: days[w.dayOfWeek],
      open: w.active,
      from: (w.from || '').slice(0, 5),
      till: (w.till || '').slice(0, 5),
    })),
    paymentMethods: Object.entries(p.paymentMethods || {}).filter(([, v]) => v).map(([k]) => k),
    images: { logo: p.companyImages?.logo || '', banner: p.companyImages?.desktop || '', bannerMobile: p.companyImages?.mobile || '' },
    sourceUrl: BASE,
  };

  const sections = [];
  const categories = [];
  const products = [];
  let pid = 1, cid = 1;

  for (const [i, s] of first.sections.entries()) {
    const app = i === 0 ? first : await getPage(s.hurl);
    const sectionId = i + 1;
    const slug = s.hurl.replace(/^section:/, '');
    const catMap = new Map();
    for (const c of app.categories || []) {
      const id = cid++;
      catMap.set(c._id, id);
      categories.push({ id, sectionId, name: clean(c.name), slug: c.hurl, description: clean(c.description) });
    }
    const items = (app.menu || []).filter((m) => m.section === s._id);
    for (const m of items) {
      const media = m.media?.[0];
      products.push({
        id: pid++,
        name: clean(m.name),
        slug: m.hurl,
        description: clean(m.description),
        price: m.price / 100,
        weight: m.weight ? `${m.weight} ${m.weightType || ''}`.trim() : '',
        image: media?.webp?.medium || media?.medium || media?.url || '',
        thumbnail: media?.webp?.thumbnail || media?.thumbnail || '',
        sectionId,
        categoryId: catMap.get(m.category) ?? null,
        available: m.available !== false,
      });
    }
    const firstImage = products.find((x) => x.sectionId === sectionId && x.image)?.image || '';
    sections.push({ id: sectionId, name: clean(s.name), slug, description: clean(s.description), image: firstImage });
    console.log(`${clean(s.name)}: ${items.length} products, ${(app.categories || []).length} categories`);
    if (i > 0) await sleep(800);
  }

  const out = { scrapedAt: new Date().toISOString(), store, sections, categories, products };
  fs.writeFileSync(OUTPUT, JSON.stringify(out, null, 2));
  console.log('Saved to', OUTPUT);
  console.log(`TOTAL: ${sections.length} sections, ${categories.length} categories, ${products.length} products`);
})().catch((e) => { console.error(e); process.exit(1); });
