/* ─────────────────────────────────────────────────────
   Printora – Mega Navigation Data
   ───────────────────────────────────────────────────── */

export type NavItem = { name: string; slug: string };

export type NavSection = { title: string; items: NavItem[] };

export type FeaturedCard = {
  title: string;
  image: string;
  button: string;
  href: string;
};

export type NavCategory = {
  id: string;
  name: string;
  slug: string;
  href?: string;           // overrides /category/${slug} when set
  sections: NavSection[];
  featured?: FeaturedCard;
};

export const navCategories: NavCategory[] = [
  /* ── 1. View All ──────────────────────────────────── */
  {
    id: 'view-all',
    name: 'View All',
    slug: 'view-all',
    href: '/dashboard',
    sections: [],
  },

  /* ── 2. Visiting Cards ────────────────────────────── */
  {
    id: 'visiting-cards',
    name: 'Visiting Cards',
    slug: 'visiting-cards',
    sections: [
      {
        title: 'Business Essentials',
        items: [
          { name: 'Standard Visiting Cards', slug: 'category/standard-visiting-cards' },
          { name: 'Matte Finish Cards',      slug: 'category/matte-finish-cards' },
          { name: 'Glossy Laminated Cards',  slug: 'category/glossy-laminated-cards' },
          { name: 'Rounded Corner Cards',    slug: 'category/rounded-corner-cards' },
        ],
      },
      {
        title: 'Premium Cards',
        items: [
          { name: 'Spot UV Cards',      slug: 'category/spot-uv-cards' },
          { name: 'Foil Stamped Cards', slug: 'category/foil-stamped-cards' },
          { name: 'Soft Touch Velvet',  slug: 'category/soft-touch-velvet-cards' },
          { name: 'Raised Print Cards', slug: 'category/raised-print-cards' },
        ],
      },
      {
        title: 'Specialty Cards',
        items: [
          { name: 'Magnetic Business Cards', slug: 'category/magnetic-business-cards' },
          { name: 'Square Cards',            slug: 'category/square-cards' },
          { name: 'Leaf Cards',              slug: 'category/leaf-cards' },
          { name: 'Mini Cards',              slug: 'category/mini-cards' },
        ],
      },
      {
        title: 'Digital & Design',
        items: [
          { name: 'QR Code Cards',      slug: 'category/qr-code-cards' },
          { name: 'NFC Smart Cards',    slug: 'category/nfc-smart-cards' },
          { name: 'Design Templates',   slug: 'category/design-templates' },
          { name: 'Upload Your Design', slug: 'category/upload-your-design' },
        ],
      },
    ],
    featured: {
      title: 'Customise Visiting Cards',
      image: '/images/visiting-cards/glossy-visiting-card.jpg',
      button: 'Customise Now',
      href: '/products/visiting-cards',
    },
  },

  /* ── 3. Stationery, Letterheads & Notebooks ──────── */
  {
    id: 'stationery',
    name: 'Stationery',
    slug: 'stationery',
    sections: [
      {
        title: 'Paper Products',
        items: [
          { name: 'Letterheads',       slug: 'category/letterheads'       },
          { name: 'Envelopes',         slug: 'category/envelopes'         },
          { name: 'Notepads',          slug: 'category/notepads'          },
          { name: 'Compliment Slips',  slug: 'category/compliment-slips'  },
        ],
      },
      {
        title: 'Notebooks & Diaries',
        items: [
          { name: 'Branded Notebooks', slug: 'category/branded-notebooks'  },
          { name: 'Spiral Notepads',   slug: 'category/spiral-notepads'    },
          { name: 'Hardcover Diaries', slug: 'category/hardcover-diaries'  },
          { name: 'Desk Planners',     slug: 'category/desk-planners'     },
        ],
      },
      {
        title: 'Folders & Binders',
        items: [
          { name: 'Presentation Folders', slug: 'category/presentation-folders' },
          { name: 'Report Covers',         slug: 'category/report-covers'        },
          { name: 'File Folders',          slug: 'category/file-folders'         },
        ],
      },
      {
        title: 'Calendars & Planners',
        items: [
          { name: 'Wall Calendars',   slug: 'category/wall-calendars'  },
          { name: 'Desk Calendars',   slug: 'category/desk-calendars'  },
          { name: 'Pocket Planners',  slug: 'category/pocket-planners' },
        ],
      },
    ],
    featured: {
      title: 'Complete Office Range',
      image:
        'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
      button: 'Browse All',
      href: '/category/stationery',
    },
  },

  /* ── 4. Stamps and Ink ────────────────────────────── */
  {
    id: 'stamps',
    name: 'Stamps and Ink',
    slug: 'stamps',
    sections: [
      {
        title: 'Self-Inking Stamps',
        items: [
          { name: 'Round Self-Inking',      slug: 'category/round-self-inking'      },
          { name: 'Rectangle Self-Inking',  slug: 'category/rectangle-self-inking'  },
          { name: 'Address Stamps',         slug: 'category/address-stamps'         },
          { name: 'Signature Stamps',       slug: 'category/signature-stamps'       },
        ],
      },
      {
        title: 'Traditional Stamps',
        items: [
          { name: 'Rubber Stamps',         slug: 'category/rubber-stamps'         },
          { name: 'Wooden Handle Stamps',  slug: 'category/wooden-handle-stamps'  },
          { name: 'Wax Seal Stamps',       slug: 'category/wax-seal-stamps'       },
        ],
      },
      {
        title: 'Ink & Accessories',
        items: [
          { name: 'Stamp Ink Pads', slug: 'category/stamp-ink-pads' },
          { name: 'Ink Refills',    slug: 'category/ink-refills'    },
          { name: 'Embossers',      slug: 'category/embossers'      },
        ],
      },
    ],
  },

  /* ── 5. Signs, Posters & Marketing Materials ─────── */
  {
    id: 'signs-marketing',
    name: 'Signs & Marketing',
    slug: 'signs-marketing',
    sections: [
      {
        title: 'Posters & Flyers',
        items: [
          { name: 'Flyers',     slug: 'signs-marketing/flyers'    },
          { name: 'Brochures',  slug: 'signs-marketing/brochures' },
          { name: 'Posters',    slug: 'signs-marketing/posters'   },
          { name: 'Leaflets',   slug: 'signs-marketing/leaflets'  },
        ],
      },
      {
        title: 'Banners & Displays',
        items: [
          { name: 'Roll-Up Banners', slug: 'signs-marketing/roll-up-banners' },
          { name: 'Flex Banners',    slug: 'signs-marketing/flex-banners'    },
          { name: 'Standees',        slug: 'signs-marketing/standees'        },
          { name: 'Table Tents',     slug: 'signs-marketing/table-tents'     },
        ],
      },
      {
        title: 'Signage',
        items: [
          { name: 'Foam Board Signs',  slug: 'signs-marketing/foam-board-signs' },
          { name: 'Acrylic Signs',     slug: 'signs-marketing/acrylic-signs'    },
          { name: 'Directional Signs', slug: 'signs-marketing/directional-signs' },
          { name: 'Window Graphics',   slug: 'signs-marketing/window-graphics'  },
        ],
      },
      {
        title: 'Outdoor Marketing',
        items: [
          { name: 'Outdoor Banners',     slug: 'signs-marketing/outdoor-banners' },
          { name: 'Flags & Feather Flags', slug: 'signs-marketing/flags-feather-flags' },
          { name: 'Yard Signs',          slug: 'signs-marketing/yard-signs'      },
        ],
      },
    ],
    featured: {
      title: 'Marketing Materials',
      image:
        'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
      button: 'Explore All',
      href: '/category/signs-marketing',
    },
  },

  /* ── 6. Labels, Stickers & Packaging ─────────────── */
  {
    id: 'labels-packaging',
    name: 'Labels & Packaging',
    slug: 'labels-packaging',
    sections: [
      {
        title: 'Labels',
        items: [
          { name: 'Product Labels',  slug: 'labels-packaging/product-labels'  },
          { name: 'Address Labels',  slug: 'labels-packaging/address-labels'  },
          { name: 'QR Code Labels',  slug: 'labels-packaging/qr-code-labels'  },
          { name: 'Roll Labels',     slug: 'labels-packaging/roll-labels'     },
        ],
      },
      {
        title: 'Stickers',
        items: [
          { name: 'Die-Cut Stickers',     slug: 'labels-packaging/die-cut-stickers'     },
          { name: 'Circle Stickers',      slug: 'labels-packaging/circle-stickers'      },
          { name: 'Square Stickers',      slug: 'labels-packaging/square-stickers'      },
          { name: 'Holographic Stickers', slug: 'labels-packaging/holographic-stickers' },
        ],
      },
      {
        title: 'Packaging',
        items: [
          { name: 'Custom Boxes',      slug: 'labels-packaging/custom-boxes'     },
          { name: 'Paper Bags',        slug: 'labels-packaging/paper-bags'       },
          { name: 'Mailer Envelopes',  slug: 'labels-packaging/mailer-envelopes' },
          { name: 'Tissue Paper',      slug: 'labels-packaging/tissue-paper'     },
        ],
      },
      {
        title: 'Seals & Tags',
        items: [
          { name: 'Hang Tags',    slug: 'labels-packaging/hang-tags'    },
          { name: 'Wax Seals',   slug: 'labels-packaging/wax-seals'    },
          { name: 'Kraft Labels', slug: 'labels-packaging/kraft-labels' },
        ],
      },
    ],
  },

  /* ── 7. Clothing, Caps & Bags ─────────────────────── */
  {
    id: 'clothing-bags',
    name: 'Clothing, Caps & Bags',
    slug: 'clothing-bags',
    sections: [
      {
        title: 'T-Shirts & Tops',
        items: [
          { name: 'Polo T-Shirts',           slug: 'category/polo-t-shirts'                    },
          { name: 'Full Sleeve T-Shirts',    slug: 'category/full-sleeve-t-shirts'             },
          { name: 'Custom Dress Shirts',     slug: 'products/custom-dress-shirts'              },
          { name: 'Embroidered Shirts',      slug: 'category/mens-embroidered-dress-shirts'    },
          { name: 'Hoodies',                 slug: 'category/hoodies'                          },
        ],
      },
      {
        title: 'Headwear',
        items: [
          { name: 'Custom Caps',  slug: 'clothing-bags/custom-caps' },
          { name: 'Bucket Hats',  slug: 'category/bucket-hats' },
          { name: 'Beanies',      slug: 'category/beanies'     },
        ],
      },
      {
        title: 'Bags',
        items: [
          { name: 'Backpacks',               slug: 'clothing-bags/backpacks'                },
          { name: 'Laptop Bags',             slug: 'clothing-bags/laptop-bags'              },
          { name: 'Travel Bags',             slug: 'clothing-bags/travel-bags'              },
          { name: 'Duffle Bags',             slug: 'clothing-bags/duffle-bags'              },
          { name: 'Embroidered Laptop Bags', slug: 'clothing-bags/embroidered-laptop-bags'  },
        ],
      },
      {
        title: 'Uniforms',
        items: [
          { name: 'Corporate Uniforms', slug: 'clothing-bags/corporate-uniforms' },
          { name: 'Sports Jerseys',     slug: 'clothing-bags/jerseys'            },
          { name: 'Aprons',             slug: 'clothing-bags/aprons'             },
        ],
      },
    ],
    featured: {
      title: 'Dress Your Brand',
      image:
        'https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
      button: 'Shop Apparel',
      href: '/category/clothing-bags',
    },
  },

  /* ── 8. Mugs, Albums & Gifts ──────────────────────── */
  {
    id: 'gifts',
    name: 'Gifts & Albums',
    slug: 'gifts',
    sections: [
      {
        title: 'Corporate Gifts',
        items: [
          { name: 'Gift Sets',           slug: 'gifts/gift-sets'           },
          { name: 'Branded Merchandise', slug: 'gifts/branded-merchandise' },
          { name: 'Award Trophies',      slug: 'gifts/trophies'            },
          { name: 'Desk Accessories',    slug: 'gifts/desk-accessories'    },
        ],
      },
      {
        title: 'Photo Products',
        items: [
          { name: 'Photo Albums',  slug: 'gifts/photo-albums'  },
          { name: 'Canvas Prints', slug: 'gifts/canvas-prints' },
          { name: 'Photo Mugs',    slug: 'gifts/photo-mugs'    },
          { name: 'Photo Books',   slug: 'gifts/photo-books'   },
        ],
      },
      {
        title: 'Seasonal Promos',
        items: [
          { name: 'Festive Packaging', slug: 'gifts/festive-packaging' },
          { name: 'Greeting Cards',    slug: 'gifts/greeting-cards'    },
          { name: 'Event Giveaways',   slug: 'gifts/event-giveaways'   },
        ],
      },
    ],
  },

  /* ── 9. Pens ──────────────────────────────────────── */
  {
    id: 'pens',
    name: 'Pens',
    slug: 'pens',
    sections: [
      {
        title: 'Ballpoint Pens',
        items: [
          { name: 'Classic Ballpoint', slug: 'pens/ballpoint'       },
          { name: 'Metal Ballpoint',   slug: 'pens/metal-ballpoint' },
          { name: 'Twist Ballpoint',   slug: 'pens/twist-ballpoint' },
        ],
      },
      {
        title: 'Gel & Roller',
        items: [
          { name: 'Gel Pens',       slug: 'pens/gel'       },
          { name: 'Rollerball Pens', slug: 'pens/rollerball' },
          { name: 'Fountain Pens',  slug: 'pens/fountain'  },
        ],
      },
      {
        title: 'Promotional Pens',
        items: [
          { name: 'Budget Promo Pens',    slug: 'pens/budget-promo' },
          { name: 'Executive Gift Pens',  slug: 'pens/executive'    },
          { name: 'Stylus Pens',          slug: 'pens/stylus'        },
          { name: 'Eco-Friendly Pens',    slug: 'pens/eco-friendly'  },
        ],
      },
    ],
  },

  /* ── 10. Drinkware ────────────────────────────────── */
  {
    id: 'drinkware',
    name: 'Drinkware',
    slug: 'drinkware',
    sections: [
      {
        title: 'Mugs',
        items: [
          { name: 'Ceramic Mugs',      slug: 'drinkware/ceramic-mugs'  },
          { name: 'Magic Colour Mugs', slug: 'drinkware/magic-mugs'    },
          { name: 'Travel Mugs',       slug: 'drinkware/travel-mugs'   },
          { name: 'Enamel Mugs',       slug: 'drinkware/enamel-mugs'   },
        ],
      },
      {
        title: 'Bottles',
        items: [
          { name: 'Stainless Steel Bottles', slug: 'drinkware/steel-bottles'   },
          { name: 'Plastic Sports Bottles',  slug: 'drinkware/sports-bottles'  },
          { name: 'Infuser Bottles',         slug: 'drinkware/infuser-bottles' },
        ],
      },
      {
        title: 'Flasks & Tumblers',
        items: [
          { name: 'Vacuum Flasks', slug: 'drinkware/vacuum-flasks' },
          { name: 'Tumblers',      slug: 'drinkware/tumblers'      },
          { name: 'Sippy Cups',    slug: 'drinkware/sippy-cups'    },
        ],
      },
    ],
    featured: {
      title: 'Custom Drinkware',
      image: '/images/drinkware/ceramic-mugs.jpg',
      button: 'Browse Mugs',
      href: '/category/drinkware',
    },
  },

  /* ── 11. Custom Polo T-shirts ─────────────────────── */
  {
    id: 'custom-polo-tshirts',
    name: 'Polo T-Shirts',
    slug: 'polo-t-shirts',
    sections: [
      {
        title: 'T-Shirts & Tops',
        items: [
          { name: 'Custom Polo T-Shirts',     slug: 'category/polo-t-shirts'                 },
          { name: 'Full Sleeve T-Shirts',     slug: 'category/full-sleeve-t-shirts'          },
          { name: 'Embroidered Dress Shirts', slug: 'category/mens-embroidered-dress-shirts' },
          { name: 'Hoodies',                  slug: 'category/hoodies'                       },
        ],
      },
      {
        title: 'Headwear',
        items: [
          { name: 'Custom Caps',  slug: 'clothing-bags/custom-caps'      },
          { name: 'Bucket Hats',  slug: 'category/bucket-hats'           },
          { name: 'Embroidered Caps', slug: 'category/caps'              },
        ],
      },
      {
        title: 'Uniforms & Team Wear',
        items: [
          { name: 'Corporate Uniforms', slug: 'clothing-bags/corporate-uniforms' },
          { name: 'Sports Team Kits',   slug: 'category/polo-t-shirts'           },
          { name: 'Staff Uniforms',     slug: 'category/polo-t-shirts'           },
        ],
      },
    ],
    featured: {
      title: 'Custom Polo T-Shirts',
      image: '/images/polo/custom-polo-tshirts.jpg',
      button: 'Shop Polos',
      href: '/category/polo-t-shirts',
    },
  },

  /* ── 12. Umbrellas & Rainwear ─────────────────────── */
  {
    id: 'umbrellas-rainwear',
    name: 'Umbrellas & Rainwear',
    slug: 'umbrellas-rainwear',
    sections: [
      {
        title: 'Umbrellas',
        items: [
          { name: 'Single Fold Umbrellas', slug: 'umbrellas-rainwear/single-fold-umbrellas' },
          { name: 'Two Fold Umbrellas',    slug: 'umbrellas-rainwear/two-fold-umbrellas'    },
          { name: 'Golf Umbrellas',        slug: 'umbrellas-rainwear/golf-umbrellas'      },
          { name: 'Sun Umbrellas',         slug: 'umbrellas-rainwear/sun-umbrellas'       },
          { name: 'Promotional Umbrellas', slug: 'umbrellas-rainwear/promotional-umbrellas' },
        ],
      },
      {
        title: 'Rainwear',
        items: [
          { name: 'Rainsuits',           slug: 'umbrellas-rainwear/rainsuits'           },
          { name: 'Waterproof Jackets',  slug: 'umbrellas-rainwear/waterproof-jackets'  },
          { name: 'Corporate Raincoats', slug: 'umbrellas-rainwear/corporate-raincoats' },
          { name: 'Safari Rain Suits',   slug: 'umbrellas-rainwear/safari-rain-suits'   },
        ],
      },
      {
        title: 'Accessories',
        items: [
          { name: 'Waterproof Rain Caps', slug: 'umbrellas-rainwear/waterproof-rain-caps' },
          { name: 'Bag Covers',          slug: 'umbrellas-rainwear/bag-covers'            },
        ],
      },
    ],
    featured: {
      title: 'Custom Umbrellas',
      image: '/images/umbrellas/single-fold-umbrellas.jpg',
      button: 'Shop Now',
      href: '/category/umbrellas-rainwear',
    },
  },
];

/* Quick lookup maps */
export const navCategoryBySlug = Object.fromEntries(
  navCategories.map((c) => [c.slug, c])
) as Record<string, NavCategory>;
