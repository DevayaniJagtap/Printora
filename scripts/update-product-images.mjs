#!/usr/bin/env node
/**
 * Printora — Product Image Updater
 * Run: node scripts/update-product-images.mjs
 *
 * Requires PEXELS_API_KEY in vistaprint-clone/.env.local
 * Free tier: 200 requests/hour, 20,000/month — more than enough for 70 products.
 *
 * What it does:
 *   1. Reads data/product-pages.json
 *   2. For each product, calls the Pexels search API with a curated query
 *   3. Picks the first result that has NOT already been used by another product
 *   4. Updates product.imageUrl with the new Pexels CDN URL
 *   5. Validates JSON then writes back to data/product-pages.json
 *   6. Prints a full before/after report
 */

import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

// ─── Load PEXELS_API_KEY from .env.local ─────────────────────────────────────
function loadApiKey() {
  try {
    const env = readFileSync(resolve(ROOT, '.env.local'), 'utf-8');
    for (const line of env.split(/\r?\n/)) {
      const m = line.match(/^PEXELS_API_KEY=(.+)$/);
      if (m) return m[1].trim().replace(/^["']|["']$/g, '');
    }
  } catch {
    // file not found — handled below
  }
  return null;
}

const API_KEY = loadApiKey();

if (!API_KEY || API_KEY === 'your_pexels_api_key_here') {
  console.error('\n❌  PEXELS_API_KEY is not configured.');
  console.error('\n    Steps to fix:');
  console.error('    1. Open vistaprint-clone/.env.local');
  console.error('    2. Get a free key at https://www.pexels.com/api/');
  console.error('    3. Replace "your_pexels_api_key_here" with your real key');
  console.error('    4. Re-run: node scripts/update-product-images.mjs\n');
  process.exit(1);
}

// ─── Per-product Pexels search queries ───────────────────────────────────────
// Each entry is a carefully worded query that returns the correct product type.
// Queries are written so the Pexels results page shows the right category of image.
const SEARCH_QUERIES = {
  // polo-t-shirts
  'product-polo-001': 'men polo shirt white pique cotton plain',
  'product-polo-002': 'performance polo shirt athletic dry fit',
  'product-polo-003': 'premium polo shirt supima cotton slim fit',
  'product-polo-004': 'women polo shirt slim fit corporate',
  'product-polo-005': 'corporate polo shirt executive navy professional',
  'product-polo-006': 'polo shirt embroidered oxford heritage',
  'product-polo-007': 'sports polo shirt team athletic colorful',
  'product-polo-008': 'organic cotton polo shirt eco sustainable',

  // umbrellas-rainwear
  'product-umbs-001': 'compact folding umbrella portable manual open',
  'product-umbs-002': 'two fold umbrella slim automatic open',
  'product-umbs-003': 'large golf umbrella outdoor sports event',
  'product-umbs-004': 'three fold sun umbrella uv protection compact',
  'product-umbs-005': 'sun umbrella compact fold portable beach',
  'product-umbs-006': 'promotional umbrella branded corporate giveaway',
  'product-umbs-007': 'umbrellas set collection multiple standing',
  'product-umbs-008': 'waterproof corporate raincoat jacket yellow',
  'product-umbs-009': 'waterproof windbreaker jacket outdoor hiking',
  'product-umbs-010': 'waterproof rain cap hat outdoor field worker',
  'product-umbs-011': 'backpack rain cover waterproof bag orange',

  // dress-shirts
  'product-ds-001': 'white formal dress shirt oxford button collar',
  'product-ds-002': 'navy blue executive dress shirt formal professional',
  'product-ds-003': 'corporate dress shirt embroidered chest logo formal',
  'product-ds-004': 'slim fit business shirt blue stretch office',
  'product-ds-005': 'custom logo formal shirt corporate uniform',
  'product-ds-006': 'women formal blouse office professional white',
  'product-ds-007': 'white oxford dress shirt uniform team budget',
  'product-ds-008': 'french cuff formal dress shirt luxury cufflinks',
  'product-ds-009': 'mandarin collar band collar shirt formal black',
  'product-ds-010': 'herringbone weave textured dress shirt grey',
  'product-ds-011': 'linen cotton blend casual formal shirt beige',
  'product-ds-012': 'striped dress shirt business two-tone blue white',

  // caps
  'product-caps-001': 'baseball cap blank cotton adjustable front view',
  'product-caps-002': 'trucker mesh cap snapback front cotton back mesh',
  'product-caps-003': 'embroidered baseball cap corporate logo navy',
  'product-caps-004': 'bucket hat unisex wide brim outdoor summer',
  'product-caps-005': 'sports performance cap polyester moisture wicking running',

  // visiting-cards
  'product-vc-001': 'glossy business cards stack close up',
  'product-vc-002': 'matte finish business cards professional stack',
  'product-vc-003': 'premium laminated business cards glossy thick',
  'product-vc-004': 'soft touch matte business card luxury tactile',
  'product-vc-005': 'ultra thick premium business cards prestige gold',
  'product-vc-006': 'rounded corner business cards modern minimal',

  // single-fold-umbrellas
  'product-sf-001': 'open umbrella promotional screen print corporate',
  'product-sf-002': 'colorful printed umbrella single panel dye sublimation',
  'product-sf-003': 'umbrella alternate colored panels multicolor outdoor',
  'product-sf-004': 'full print umbrella all panels brand coverage premium',
  'product-sf-005': 'umbrellas bulk set corporate promotional value',

  // two-fold-umbrellas
  'product-tf-001': 'compact two fold umbrella folded closed',
  'product-tf-002': 'folding umbrella open colorful single panel',
  'product-tf-003': 'two fold umbrella alternate panels custom branded',
  'product-tf-004': 'premium folding umbrella full print luxury',

  // mens-embroidered-dress-shirts
  'product-meds-001': 'white formal shirt embroidery chest logo corporate',
  'product-meds-002': 'navy formal shirt embroidered logo executive slim',
  'product-meds-003': 'sky blue corporate formal shirt embroidery office',
  'product-meds-004': 'black slim fit formal shirt embroidered professional',
  'product-meds-005': 'grey formal shirt screen print polyester office',
  'product-meds-006': 'mandarin band collar formal shirt embroidery executive',
  'product-meds-007': 'striped formal shirt embroidered two-tone business',

  // full-sleeve-t-shirts
  'product-fst-001': 'long sleeve cotton t-shirt plain casual everyday',
  'product-fst-002': 'slim fit long sleeve t-shirt cotton minimal',
  'product-fst-003': 'athletic performance long sleeve shirt polyester sport',
  'product-fst-004': 'women long sleeve fitted t-shirt cotton casual',
  'product-fst-005': 'heavy thick cotton long sleeve t-shirt unisex',
  'product-fst-006': 'full sleeve printed t-shirt full color dtg graphic',

  // hoodies
  'product-hood-001': 'pullover hoodie cotton fleece casual plain',
  'product-hood-002': 'slim fit pullover hoodie cotton poly blend',
  'product-hood-003': 'zip up hoodie corporate cotton casual',
  'product-hood-004': 'heavyweight thick fleece hoodie premium cotton',
  'product-hood-005': 'oversized hoodie street style loose fit urban',
  'product-hood-006': 'zip up polyester fleece hoodie slim premium',
};

// ─── Pexels API ───────────────────────────────────────────────────────────────
async function searchPexels(query) {
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=20&orientation=square`;
  const res = await fetch(url, { headers: { Authorization: API_KEY } });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status}: ${body.slice(0, 120)}`);
  }
  const json = await res.json();
  return json.photos ?? [];
}

// ─── Build standard Pexels CDN URL ───────────────────────────────────────────
function buildImageUrl(photoId) {
  return `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400`;
}

// ─── Extract photo ID from an existing Pexels URL ────────────────────────────
function extractPhotoId(url) {
  const m = url?.match(/photos\/(\d+)\//);
  return m ? m[1] : null;
}

// ─── Rate-limit friendly delay ────────────────────────────────────────────────
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ─── Main ─────────────────────────────────────────────────────────────────────
async function main() {
  console.log('');
  console.log('╔══════════════════════════════════════════════════╗');
  console.log('║   Printora — Product Image Updater (Pexels API)  ║');
  console.log('╚══════════════════════════════════════════════════╝');
  console.log('');

  const jsonPath = resolve(ROOT, 'data', 'product-pages.json');
  const raw = readFileSync(jsonPath, 'utf-8');
  const data = JSON.parse(raw);

  // Global set of used Pexels photo IDs across all products
  const usedIds = new Set();

  const report = {
    updated: [],
    unchanged: [],
    skipped: [],
    errors: [],
  };

  let totalProducts = 0;
  let requestCount = 0;

  for (const category of data.categories) {
    console.log(`\n📂  ${category.slug}  (${category.products.length} products)`);
    console.log('    ' + '─'.repeat(50));

    for (const product of category.products) {
      totalProducts++;
      const query = SEARCH_QUERIES[product.id];

      if (!query) {
        console.log(`    ⚠️  ${product.id} — no query defined, skipping`);
        report.skipped.push({ id: product.id, reason: 'no query in SEARCH_QUERIES' });
        // Still register the existing photo ID so it blocks duplicates
        const existingId = extractPhotoId(product.imageUrl);
        if (existingId) usedIds.add(existingId);
        continue;
      }

      // Rate limit: 300ms between requests (~3 req/s, well within Pexels limits)
      if (requestCount > 0) await sleep(300);

      try {
        const photos = await searchPexels(query);
        requestCount++;

        if (photos.length === 0) {
          console.log(`    ⚠️  ${product.id} — no Pexels results for "${query}"`);
          report.skipped.push({ id: product.id, reason: 'no results', query });
          const existingId = extractPhotoId(product.imageUrl);
          if (existingId) usedIds.add(existingId);
          continue;
        }

        // Pick the first photo that isn't already used by another product
        const picked = photos.find((p) => !usedIds.has(String(p.id)));

        if (!picked) {
          console.log(`    ⚠️  ${product.id} — all ${photos.length} results already used elsewhere`);
          report.skipped.push({ id: product.id, reason: 'all results duplicate', query });
          const existingId = extractPhotoId(product.imageUrl);
          if (existingId) usedIds.add(existingId);
          continue;
        }

        const pickedId = String(picked.id);
        const currentId = extractPhotoId(product.imageUrl);
        usedIds.add(pickedId);

        if (pickedId === currentId) {
          console.log(`    ✅  ${product.id} — photo ${pickedId} confirmed correct`);
          report.unchanged.push({ id: product.id, photoId: pickedId });
        } else {
          const newUrl = buildImageUrl(pickedId);
          product.imageUrl = newUrl;
          const altText = (picked.alt ?? '').slice(0, 60);
          console.log(`    🔄  ${product.id}`);
          console.log(`         ${currentId ?? 'unknown'} → ${pickedId}`);
          console.log(`         "${altText}"`);
          report.updated.push({
            id: product.id,
            name: product.name,
            from: currentId,
            to: pickedId,
            query,
            alt: picked.alt ?? '',
          });
        }
      } catch (err) {
        console.error(`    ❌  ${product.id} — ${err.message}`);
        report.errors.push({ id: product.id, error: err.message });
        // Keep existing photo ID registered so it doesn't block others unnecessarily
        const existingId = extractPhotoId(product.imageUrl);
        if (existingId) usedIds.add(existingId);
      }
    }
  }

  // ─── Validate + write ─────────────────────────────────────────────────────
  const output = JSON.stringify(data, null, 2);
  JSON.parse(output); // throws if the output is not valid JSON
  writeFileSync(jsonPath, output, 'utf-8');

  // ─── Final report ─────────────────────────────────────────────────────────
  console.log('');
  console.log('╔══════════════════════════════════════════════════╗');
  console.log('║                   FINAL REPORT                  ║');
  console.log('╚══════════════════════════════════════════════════╝');
  console.log('');
  console.log(`  Total products processed : ${totalProducts}`);
  console.log(`  Pexels API requests made : ${requestCount}`);
  console.log(`  🔄  Updated              : ${report.updated.length}`);
  console.log(`  ✅  Already correct      : ${report.unchanged.length}`);
  console.log(`  ⏭   Skipped              : ${report.skipped.length}`);
  console.log(`  ❌  Errors               : ${report.errors.length}`);

  if (report.updated.length > 0) {
    console.log('\n  Changed images:');
    for (const u of report.updated) {
      console.log(`\n    ${u.id}  (${u.name})`);
      console.log(`      Query : "${u.query}"`);
      console.log(`      From  : photo ${u.from ?? 'unknown'}`);
      console.log(`      To    : photo ${u.to}`);
      console.log(`      Alt   : "${u.alt.slice(0, 80)}"`);
    }
  }

  if (report.skipped.length > 0) {
    console.log('\n  Skipped (kept existing image):');
    for (const s of report.skipped) {
      console.log(`    ${s.id} — ${s.reason}`);
    }
  }

  if (report.errors.length > 0) {
    console.log('\n  Errors:');
    for (const e of report.errors) {
      console.log(`    ${e.id}: ${e.error}`);
    }
  }

  console.log('');
  console.log('  ✅  data/product-pages.json written successfully.');
  console.log('');
  console.log('  Next steps:');
  console.log('  1. Delete vistaprint-clone/.next/  (clears Turbopack cache)');
  console.log('  2. Run: npm run dev');
  console.log('  3. Check each category page to verify images look correct.');
  console.log('');
}

main().catch((err) => {
  console.error('\n💥  Fatal error:', err.message);
  process.exit(1);
});
