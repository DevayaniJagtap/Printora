/**
 * Printora — Centralized Product Image Registry
 *
 * Single source of truth for every product image used across:
 *   - Homepage carousels
 *   - Category pages
 *   - Product detail pages
 *   - Explore categories grid
 *   - Umbrella & Rainwear product listings
 *
 * Sources
 *  · Pexels CDN  (already in next.config.ts remotePatterns)
 *  · VistaPrint Cloudinary CDN (already in next.config.ts remotePatterns)
 *
 * Rules
 *  · Every product key maps to exactly ONE fixed URL.
 *  · No Math.random, no Date.now, no dynamic selection.
 *  · All URLs are confirmed-working from the existing codebase.
 */

/* ── Helpers ──────────────────────────────────────────── */

const pexels = (id: number, w = 400, h = 400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=${h}&w=${w}`;

const pexelsWide = (id: number) => pexels(id, 1200, 627);

const vp = (path: string, w: 450 | 900 | 1920 = 900) =>
  `https://cms.cloudinary.vpsvc.com/image/upload/c_scale,dpr_auto,f_auto,w_${w}/${path}`;

/* ── VistaPrint Cloudinary product paths ─────────────── */

const VP_POLO_1       = 'India%20LOB/NVHP/New%20Home%20Page/NEW%20-%20NVHP%20Tiles/Top%20Selling%20Bulk%20Products/IN_NVHPTiles_PoloT-Shirts_01';
const VP_POLO_2       = 'India%20LOB/NVHP/New%20Home%20Page/NEW%20-%20NVHP%20Tiles/Top%20Selling%20Bulk%20Products/IN_NVHPTiles_Premium-Polo-T-Shirts_02';
const VP_POLO_WOMEN   = 'India%20LOB/NVHP/New%20Home%20Page/NEW%20-%20NVHP%20Tiles/Trending%20Products/Embroidered-Women-Polo-T-Shirts_01';
const VP_POLO_MULTI   = 'India%20LOB/NVHP/New%20Home%20Page/NEW%20-%20NVHP%20Tiles/Trending%20Products/Printed-Polos---Multi-Location01';
const VP_CAP_1        = 'India%20LOB/NVHP/New%20Home%20Page/NEW%20-%20NVHP%20Tiles/Trending%20Products/Printed-Caps_01';
const VP_LABELS       = 'India%20LOB/NVHP/New%20Home%20Page/NEW%20-%20NVHP%20Tiles/Explore%20More/Product-_-Packaging-Labels01';
const VP_MUG_1        = 'India%20LOB/NVHP/New%20Home%20Page/NEW%20-%20NVHP%20Tiles/Top%20Selling%20Bulk%20Products/IN_NVHPTiles_Mugs_03';
const VP_POLO_HERO    = 'India%20LOB/NVHP/New%20Home%20Page/Production/3rd%20Feb%202025/IN_Polo_PrintedT-Shirts_Marquee_01_1';
const VP_ALBUM_HERO   = 'India%20LOB/NVHP/New%20Home%20Page/Production/14th%20Nov%202024/IN_Photo-Album_Wedding_Marquee_01';

/* ═══════════════════════════════════════════════════════
   PRODUCT IMAGE MAP — every key is a fixed product image
   ═══════════════════════════════════════════════════════ */

export const IMG = {

  /* ── Visiting Cards ─────────────────────────────────── */
  visitingCards:         pexels(6893341),         // Business cards held in hand
  visitingCardsWide:     pexelsWide(6893341),
  roundedCornerCards:    pexels(7688336),          // Business cards close-up on desk
  roundedCornerWide:     pexelsWide(7688336),
  leafCards:             pexels(5632399),          // Printed card materials
  magneticCards:         pexels(4792509),          // Cards on desk
  cardHolder:            pexels(7688336),
  postcard:              pexels(5632399),
  cardGallery1:          pexelsWide(6893341),
  cardGallery2:          pexelsWide(7688336),
  cardGallery3:          pexelsWide(5632399),
  cardGallery4:          pexelsWide(4792509),

  /* ── Stationery & Office ────────────────────────────── */
  letterheads:           pexels(4792509),          // Desk with letterhead documents
  letterheadsWide:       pexelsWide(4792509),
  envelopes:             pexels(7688336),
  notepads:              pexels(4792509),
  flyers:                pexels(5632399),          // Printed marketing materials
  brochures:             pexels(5632399),
  stationeryOffice:      pexels(4792509),

  /* ── Polo T-Shirts ──────────────────────────────────── */
  poloShirt1:            vp(VP_POLO_1),            // Men's polo — branded
  poloShirt2:            vp(VP_POLO_2),            // Premium polo
  poloWomen:             vp(VP_POLO_WOMEN),        // Women's embroidered polo
  poloMultiPrint:        vp(VP_POLO_MULTI),        // Multi-location print polo
  poloHero:              vp(VP_POLO_HERO, 1920),   // Wide hero banner polo
  poloGallery1:          pexelsWide(6804601),      // Green polo
  poloGallery2:          pexelsWide(7689759),      // Polo shirt woman
  poloGallery3:          pexelsWide(9207240),      // Polo variant
  poloGallery4:          pexelsWide(7718712),      // Polo variant 2

  /* ── Custom T-Shirts ────────────────────────────────── */
  tShirt1:               pexels(12002146),         // Custom t-shirt
  tShirt2:               pexels(7689759),          // Branded t-shirt

  /* ── Corporate Shirts / Dress Shirts ───────────────── */
  corporateShirt:        pexels(3028278),          // White dress shirt on hanger
  corporateShirtWide:    pexelsWide(3028278),

  /* ── Caps ───────────────────────────────────────────── */
  cap1:                  vp(VP_CAP_1),             // Printed cap — branded
  cap1Wide:              vp(VP_CAP_1, 900),
  capSideView:           pexels(1124465),          // Cap side view
  capDetail:             pexels(844867),           // Cap detail shot
  capWomen:              pexels(9775723),          // Baseball cap woman
  capRelated:            pexels(9775723),

  /* ── Mugs & Drinkware ───────────────────────────────── */
  mug1:                  vp(VP_MUG_1),             // Printed ceramic mug
  mug2:                  pexels(302899),           // Coffee mug close-up
  drinkware:             vp(VP_MUG_1),

  /* ── Labels & Packaging ─────────────────────────────── */
  labels:                vp(VP_LABELS),            // Product & packaging labels
  packaging:             vp(VP_LABELS),
  stickers:              pexels(3837466),          // Colorful sticker sheet

  /* ── Pens ───────────────────────────────────────────── */
  pen:                   pexels(6456218),          // Branded pen on notepad
  penWide:               pexelsWide(6456218),

  /* ── Bags & Accessories ─────────────────────────────── */
  toteBag:               pexels(4618583),          // Tote bag
  toteBagWide:           pexelsWide(4618583),

  /* ── Photo Albums & Gifts ───────────────────────────── */
  photoAlbum:            pexels(1251175),          // Photo album open
  albumHero:             vp(VP_ALBUM_HERO, 1920),  // Wedding album hero

  /* ── Keychains (branded small item — closest match) ─── */
  keychain:              pexels(6456218),          // Small branded item (pen)
  keychainMetal:         pexels(6456218),

  /* ── Aprons (apparel — closest available match) ─────── */
  apron:                 pexels(3028278),          // Apparel on hanger
  apronChef:             pexels(3028278),
  apronKit:              pexels(3028278),

  /* ── Umbrellas ──────────────────────────────────────── */
  umbrellaStreet:        pexels(2824173),          // Colorful umbrellas on street
  umbrellaPerson:        pexels(1477459),          // Person holding umbrella
  umbrellaClose:         pexels(4668474),          // Umbrella close-up
  umbrellaSun:           pexels(3972854),          // Sun umbrella
  umbrellaBlack:         pexels(1530259),          // Black umbrella
  umbrellaHero:          pexels(2824173, 960, 720),// Hero image (wider)

  /* ── Rainwear (outerwear/apparel — best available) ───── */
  rainJacket:            pexelsWide(3028278),      // Jacket on hanger
  rainJacketWomen:       pexels(7689759),          // Women's jacket variant
  rainSuit:              pexels(6804601),          // Full-body apparel shot
  rainSuitPremium:       pexels(12002146),         // Premium apparel
  rainCoatCorporate:     vp(VP_POLO_2),            // Corporate outerwear style
  rainCoatSafety:        pexels(3028278),          // Safety apparel
  rainCapWaterproof:     vp(VP_CAP_1, 450),        // Waterproof cap
  rainBagCover:          pexels(4618583),          // Bag/cover
};

/* ── Product-to-image mapping table (for documentation) ─
   Key                     → Image description
   visitingCards           → Person holding white business cards (Pexels 6893341)
   roundedCornerCards      → Business cards on desk close-up (Pexels 7688336)
   letterheads             → Desk with letterhead documents (Pexels 4792509)
   flyers                  → Printed marketing sheets (Pexels 5632399)
   stickers                → Colorful sticker sheet (Pexels 3837466)
   photoAlbum              → Open photo album (Pexels 1251175)
   poloShirt1              → Men's branded polo (VistaPrint CDN - polo)
   poloShirt2              → Premium polo (VistaPrint CDN - premium polo)
   poloWomen               → Women's embroidered polo (VistaPrint CDN)
   poloMultiPrint          → Multi-print polo (VistaPrint CDN)
   cap1                    → Printed cap (VistaPrint CDN - caps)
   mug1                    → Printed ceramic mug (VistaPrint CDN - mugs)
   labels                  → Product packaging labels (VistaPrint CDN - labels)
   pen                     → Branded pen on notepad (Pexels 6456218)
   toteBag                 → Branded tote bag (Pexels 4618583)
   umbrellaStreet          → Colorful branded umbrellas (Pexels 2824173)
   umbrellaPerson          → Person with umbrella (Pexels 1477459)
   ─────────────────────────────────────────────────────── */
