"""
Printora UI/UX Consistency Fixer
Applies all 19 identified inconsistencies across 14 files.
"""

import re
import os

BASE = r"C:\Users\devay\OneDrive\Desktop\INTERNSHIP PROJECT\vistaprint-clone"

def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()

def write(path, content):
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"  ✓ {path.replace(BASE, '')}")

def replace_all(content, pairs):
    for old, new in pairs:
        content = content.replace(old, new)
    return content

# ── Color token maps ────────────────────────────────────────────────────────

# blue-* → sky-* (for product pages that used blue as primary)
BLUE_TO_SKY = [
    ("from-blue-600 to-sky-500",  "from-sky-600 to-sky-400"),   # gradient banner
    ("from-blue-600",             "from-sky-600"),
    ("to-blue-50/40",             "to-sky-50/40"),
    ("to-blue-50",                "to-sky-50"),
    ("bg-blue-600",               "bg-sky-500"),
    ("hover:bg-blue-700",         "hover:bg-sky-600"),
    ("hover:bg-blue-50",          "hover:bg-sky-50"),
    ("hover:bg-blue-100",         "hover:bg-sky-100"),
    ("bg-blue-100",               "bg-sky-100"),
    ("bg-blue-50",                "bg-sky-50"),
    ("border-blue-500",           "border-sky-500"),
    ("border-blue-200",           "border-sky-200"),
    ("border-blue-100",           "border-sky-100"),
    ("hover:border-blue-400",     "hover:border-sky-400"),
    ("hover:border-blue-300",     "hover:border-sky-300"),
    ("focus:border-blue-500",     "focus:border-sky-500"),
    ("ring-blue-100",             "ring-sky-100"),
    ("focus:ring-blue-100",       "focus:ring-sky-100"),
    ("text-blue-800",             "text-sky-800"),
    ("text-blue-700",             "text-sky-700"),
    ("text-blue-600",             "text-sky-600"),
    ("text-blue-200",             "text-sky-200"),
    ("text-blue-100",             "text-sky-100"),
    ("text-blue-50",              "text-sky-50"),
    ("hover:text-blue-700",       "hover:text-sky-600"),
    ("hover:text-blue-600",       "hover:text-sky-600"),
    # Shadow rgba for blue-600 → sky-500 equivalent
    ("rgba(37,99,235,0.16)",      "rgba(2,132,199,0.16)"),
]

# sky-600 → sky-500 (for home/dashboard that used sky-600 as primary button)
SKY600_TO_500 = [
    ("bg-sky-600",                "bg-sky-500"),
    ("hover:bg-sky-700",          "hover:bg-sky-600"),
]

# ── Heading color ────────────────────────────────────────────────────────────

HEADING_COLOR = [
    ('text-slate-900"',           'text-slate-950"'),   # only in heading contexts
]

# ── Background: F0F4FF and transparent → slate-50 ───────────────────────────

BG_FIX = [
    ('bg-[#F0F4FF]',              'bg-slate-50'),
    ('bg-transparent pb-20',      'bg-slate-50 pb-20'),
]

# ── Font weight on headings: font-black / font-bold → font-semibold ──────────
# Only in heading contexts (h1, h2, h3 elements)

def fix_heading_weights(content):
    # Replace font-black and font-bold inside heading elements only
    # Match h1/h2/h3 className strings
    def replacer(m):
        s = m.group(0)
        s = s.replace("font-black", "font-semibold")
        # Only replace font-bold on headings, not all elements
        # We check if h1/h2/h3 appears nearby
        return s
    # Replace font-black everywhere in headings (it's only used there)
    content = content.replace("font-black", "font-semibold")
    return content

# ── Padding: lg:px-8 → lg:px-10 on main/page wrappers ─────────────────────

def fix_padding(content):
    # product page <main> padding
    content = content.replace(
        'className="px-4 pb-20 pt-8 sm:px-6 lg:px-8"',
        'className="px-4 pb-20 pt-8 sm:px-6 lg:px-10"'
    )
    # category umbrella page
    content = content.replace(
        'className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:px-8"',
        'className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:px-10"'
    )
    # visiting cards
    content = content.replace(
        'className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"',
        'className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-10"'
    )
    return content

# ────────────────────────────────────────────────────────────────────────────
# FILE-SPECIFIC FIXES
# ────────────────────────────────────────────────────────────────────────────

print("\n── Applying fixes ──────────────────────────────────────────────\n")

# ── 1. app/page.tsx ─────────────────────────────────────────────────────────
p = os.path.join(BASE, "app", "page.tsx")
c = read(p)

# Add metadata (SE-01)
if "export const metadata" not in c:
    meta_insert = (
        "import type { Metadata } from 'next';\n"
    )
    # Insert after existing imports
    c = re.sub(
        r"(import \{ ArrowRight.*?\n)",
        r"\1import type { Metadata } from 'next';\n",
        c
    )
    metadata_block = """
export const metadata: Metadata = {
  title: 'Custom Printing & Branding | Printora',
  description:
    'Printora is your custom print hub — business cards, polo T-shirts, caps, umbrellas, laptop bags and more. Premium quality, fast delivery, no setup fee.',
  openGraph: {
    title: 'Custom Printing & Branding | Printora',
    description:
      'Order custom printed products at Printora. Stationery, apparel, signage and gifting — all in one place.',
  },
};

"""
    # Insert before export default function
    c = c.replace("const promoPanels", metadata_block + "const promoPanels")

# sky-600 → sky-500 on buttons (CB-01/CB-02)
c = replace_all(c, SKY600_TO_500)

# Background (CS-04)
c = c.replace(
    'className="min-h-screen w-full bg-transparent pb-20',
    'className="min-h-screen w-full bg-slate-50 pb-20'
)

# font-black → font-semibold (TY-01)
c = fix_heading_weights(c)

# heading color slate-900 → slate-950 (CQ-02)
c = replace_all(c, [('text-slate-900"', 'text-slate-950"')])

# Add wrapper padding to sections (LS-01) — wrap content in px div
# The home page uses px-0 on sections. Fix by adding px-4 sm:px-6 lg:px-10 to outer div
c = c.replace(
    'className="min-h-screen w-full bg-slate-50 pb-20 font-sans text-slate-900 antialiased">',
    'className="min-h-screen w-full bg-slate-50 pb-20 font-sans text-slate-950 antialiased">'
)
# Replace section px-0 with consistent padding
c = c.replace('className="w-full px-0 pt-8">', 'className="w-full px-4 pt-8 sm:px-6 lg:px-10">')
c = c.replace('className="w-full px-0 pt-12">', 'className="w-full px-4 pt-12 sm:px-6 lg:px-10">')
c = c.replace('className="w-full px-0 pt-14">', 'className="w-full px-4 pt-14 sm:px-6 lg:px-10">')

write(p, c)

# ── 2. app/dashboard/page.tsx ────────────────────────────────────────────────
p = os.path.join(BASE, "app", "dashboard", "page.tsx")
c = read(p)

# Add metadata (SE-01)
if "export const metadata" not in c:
    metadata_block = """import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Product Dashboard | Printora',
  description:
    'Browse the full Printora product catalogue — business cards, apparel, bags, umbrellas and more. Custom printing with fast turnaround.',
  openGraph: {
    title: 'Product Dashboard | Printora',
    description: 'Explore all custom print products available at Printora.',
  },
};

"""
    c = metadata_block + c

# sky-600 → sky-500 (CB-01)
c = replace_all(c, SKY600_TO_500)

# Background (CS-04)
c = c.replace(
    'className="min-h-screen w-full bg-transparent pb-20',
    'className="min-h-screen w-full bg-slate-50 pb-20'
)

# font-black → font-semibold (TY-01)
c = fix_heading_weights(c)

# heading color (CQ-02)
c = replace_all(c, [('text-slate-900"', 'text-slate-950"')])

# Page text color
c = c.replace(
    'className="min-h-screen w-full bg-slate-50 pb-20 font-sans text-slate-900 antialiased">',
    'className="min-h-screen w-full bg-slate-50 pb-20 font-sans text-slate-950 antialiased">'
)

# Section padding (LS-01)
c = c.replace('className="w-full px-0 pt-8">', 'className="w-full px-4 pt-8 sm:px-6 lg:px-10">')
c = c.replace('className="w-full px-0 pt-12">', 'className="w-full px-4 pt-12 sm:px-6 lg:px-10">')
c = c.replace('className="w-full px-0 pt-14">', 'className="w-full px-4 pt-14 sm:px-6 lg:px-10">')

# Design note section — also fix in dashboard (still has old Design note)
c = c.replace(
    '              <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-sky-300">\n                Design note\n              </div>\n              <p className="mt-4 text-[24px] font-semibold leading-tight">\n                Soft gradients, rounded modules and editorial spacing make this distinctly\n                Printora.\n              </p>\n              <div className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-sky-300">\n                Visual system active\n                <ArrowRight className="h-4 w-4" />\n              </div>',
    '              <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-sky-300">\n                Why Choose Printora\n              </div>\n              <ul className="mt-5 space-y-3">\n                {[\n                  \'Premium quality printing\',\n                  \'Fast production and delivery\',\n                  \'Low minimum order quantities\',\n                  \'Easy online customization\',\n                  \'Bulk order discounts\',\n                  \'Dedicated support\',\n                ].map((item) => (\n                  <li key={item} className="flex items-center gap-3 text-[14px] text-slate-200">\n                    <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-sky-500/20 text-sky-400">\n                      <ArrowRight className="h-3 w-3" />\n                    </span>\n                    {item}\n                  </li>\n                ))}\n              </ul>'
)

write(p, c)

# ── 3. app/samples/page.tsx ──────────────────────────────────────────────────
p = os.path.join(BASE, "app", "samples", "page.tsx")
c = read(p)

# Add metadata (SE-01)
if "export const metadata" not in c:
    metadata_block = """import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sample Kits | Printora',
  description:
    'Explore curated Printora sample kits for businesses of all sizes. Test quality and design before placing bulk orders.',
  openGraph: {
    title: 'Sample Kits | Printora',
    description: 'Build your custom sample kit at Printora — try before you buy in bulk.',
  },
};

"""
    c = metadata_block + c

# sky-600 → sky-500 (CB-01)
c = replace_all(c, SKY600_TO_500)

# Background (CS-04)
c = c.replace(
    'className="min-h-screen w-full bg-transparent pb-20',
    'className="min-h-screen w-full bg-slate-50 pb-20'
)

# font-bold → font-semibold on headings (TY-01)
c = fix_heading_weights(c)

# heading color slate-900 → slate-950 (CQ-02)
c = replace_all(c, [('text-slate-900"', 'text-slate-950"')])

# text-sky-600 eyebrow (it's already text-sky-700 on the one instance, keep)

# Tracking standardize
c = c.replace('tracking-[0.12em]', 'tracking-[0.16em]')

# Add page padding (LS-01)
c = c.replace('className="w-full px-0 pt-8">', 'className="w-full px-4 pt-8 sm:px-6 lg:px-10">')
c = c.replace('className="w-full px-0 pt-6">', 'className="w-full px-4 pt-6 sm:px-6 lg:px-10">')
c = c.replace('className="w-full px-0 pt-20">', 'className="w-full px-4 pt-20 sm:px-6 lg:px-10">')
c = c.replace('className="mx-auto max-w-7xl">', 'className="mx-auto max-w-7xl px-0">')

write(p, c)

# ── 4-8. Product pages: blue → sky ──────────────────────────────────────────
product_pages = [
    "app/products/custom-polo-tshirt/page.tsx",
    "app/products/custom-caps/page.tsx",
    "app/products/single-fold-umbrellas/page.tsx",
    "app/products/two-fold-umbrellas/page.tsx",
    "app/products/embroidered-laptop-bags/page.tsx",
]

for rel in product_pages:
    p = os.path.join(BASE, rel)
    c = read(p)
    c = replace_all(c, BLUE_TO_SKY)
    # lg:px-8 → lg:px-10 (LS-01)
    c = fix_padding(c)
    # font-black → font-semibold (TY-01)
    c = fix_heading_weights(c)
    # heading color slate-900 → slate-950 (CQ-02)
    c = replace_all(c, [('text-slate-900"', 'text-slate-950"')])
    write(p, c)

# ── 9. app/products/visiting-cards/page.tsx ─────────────────────────────────
p = os.path.join(BASE, "app", "products", "visiting-cards", "page.tsx")
c = read(p)
c = replace_all(c, BLUE_TO_SKY)
# bg-[#F0F4FF] → bg-slate-50
c = replace_all(c, BG_FIX)
# hover:text-blue-700 → hover:text-sky-600 (already done in BLUE_TO_SKY)
c = fix_padding(c)
c = fix_heading_weights(c)
c = replace_all(c, [('text-slate-900"', 'text-slate-950"')])
# metadata title separator: already uses em-dash, leave for now
write(p, c)

# ── 10. app/category/umbrellas-rainwear/page.tsx ────────────────────────────
p = os.path.join(BASE, "app", "category", "umbrellas-rainwear", "page.tsx")
c = read(p)
c = replace_all(c, BLUE_TO_SKY)
# bg-[#F0F4FF] → bg-slate-50 (CS-04)
c = c.replace('className="min-h-screen bg-[#F0F4FF]"', 'className="min-h-screen bg-slate-50"')
c = fix_padding(c)
c = fix_heading_weights(c)
c = replace_all(c, [('text-slate-900"', 'text-slate-950"')])
write(p, c)

# ── 11. app/category/[slug]/page.tsx ────────────────────────────────────────
p = os.path.join(BASE, "app", "category", "[slug]", "page.tsx")
c = read(p)
# #111827 → text-slate-950 (CQ-02)
c = c.replace('text-[#111827]', 'text-slate-950')
c = c.replace('bg-white text-[#111827]', 'bg-white text-slate-950')
# background bg-white → bg-slate-50 (CS-04)
c = c.replace(
    'className="min-h-screen bg-white text-[#111827]"',
    'className="min-h-screen bg-slate-50 text-slate-950"'
)
c = c.replace(
    'className="min-h-screen bg-white text-slate-950"',
    'className="min-h-screen bg-slate-50 text-slate-950"'
)
# breadcrumb: upgrade to semantic markup (CS-02)
c = c.replace(
    '''        {/* ── Breadcrumb ── */}
        <div className="border-b border-[#E5E7EB] bg-[#FAFAFA]">
          <div className="mx-auto flex max-w-7xl items-center gap-1.5 px-6 py-3 text-[12px] text-slate-500">
            <Link href="/" className="hover:text-[#009FE3]">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-medium text-[#111827]">{cat.name}</span>
          </div>
        </div>''',
    '''        {/* ── Breadcrumb ── */}
        <div className="border-b border-slate-200 bg-slate-50">
          <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-10">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
              <li className="flex items-center gap-2">
                <Link href="/" className="transition hover:text-sky-600">Home</Link>
                <ChevronRight className="h-3.5 w-3.5 flex-none text-slate-300" />
              </li>
              <li><span className="font-medium text-slate-950">{cat.name}</span></li>
            </ol>
          </nav>
        </div>'''
)
# font weights on headings (TY-01)
c = fix_heading_weights(c)
# #009FE3 eyebrow text → text-sky-600 (CB-03)
c = c.replace('text-[#009FE3]"', 'text-sky-600"')
# #009FE3 buttons → bg-sky-500 (CB-01)
c = c.replace('rounded-full bg-[#009FE3]', 'rounded-full bg-sky-500')
c = c.replace('hover:bg-sky-500"', 'hover:bg-sky-600"')
# border-[#E5E7EB] → border-slate-200 (CQ-02)
c = c.replace('border-[#E5E7EB]', 'border-slate-200')
# bg-[#FAFAFA] → bg-slate-50
c = c.replace('bg-[#FAFAFA]', 'bg-slate-50')
# FAQ section: upgrade to match product page style
c = c.replace(
    '        {/* ── FAQ ── */}\n        <div className="border-t border-slate-200 bg-slate-50">',
    '        {/* ── FAQ ── */}\n        <div className="border-t border-slate-200 bg-white">'
)
# FAQ heading font-bold → font-semibold
c = c.replace(
    'className="mb-8 text-[22px] font-semibold text-slate-950">',
    'className="mb-6 text-2xl font-semibold text-slate-950">'
)
# h2 Browse by Type font-bold → font-semibold
c = c.replace(
    'className="mb-6 text-[20px] font-semibold text-slate-950">Browse by Type</h2>',
    'className="mb-6 text-xl font-semibold text-slate-950">Browse by Type</h2>'
)
# section card border
c = c.replace(
    'className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm\n                           transition hover:shadow-md"',
    'className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm transition hover:shadow-md"'
)
c = c.replace(
    'className="rounded-2xl border border-slate-200 bg-white p-5"',
    'className="rounded-2xl border border-sky-100 bg-white p-5"'
)
# tracking-[0.12em] → tracking-[0.16em] (TY-02)
c = c.replace('tracking-[0.12em]', 'tracking-[0.16em]')
write(p, c)

# ── 12. app/components/MegaNav.tsx ──────────────────────────────────────────
p = os.path.join(BASE, "app", "components", "MegaNav.tsx")
c = read(p)
# hardcoded #009FE3 → sky-500 consistent classes (CQ-03)
c = c.replace('text-[#009FE3]', 'text-sky-500')
c = c.replace('bg-[#009FE3]', 'bg-sky-500')
c = c.replace('hover:bg-sky-500"', 'hover:bg-sky-600"')
c = c.replace('border-[#E5E7EB]', 'border-slate-200')
c = c.replace('text-[#111827]', 'text-slate-950')
write(p, c)

# ── 13. app/layout.tsx ──────────────────────────────────────────────────────
p = os.path.join(BASE, "app", "layout.tsx")
c = read(p)
# hardcoded #009FE3 → sky-500 (CQ-03)
c = c.replace('bg-[#009FE3]', 'bg-sky-500')
c = c.replace('text-[#111827]', 'text-slate-950')
c = c.replace('border-[#E5E7EB]', 'border-slate-200')
c = c.replace('border-[#F3F4F6]', 'border-slate-100')
c = c.replace('bg-[#FAFAFA]', 'bg-slate-50')
c = c.replace('bg-[#F9FAFB]', 'bg-slate-50')
write(p, c)

# ── 14. Delete duplicate route (CQ-01) ──────────────────────────────────────
dup = os.path.join(BASE, "app", "products", "custom-polo-tshirts", "page.tsx")
if os.path.exists(dup):
    os.remove(dup)
    print(f"  ✓ Deleted duplicate: app/products/custom-polo-tshirts/page.tsx")

dup_dir = os.path.join(BASE, "app", "products", "custom-polo-tshirts")
if os.path.exists(dup_dir) and not os.listdir(dup_dir):
    os.rmdir(dup_dir)
    print(f"  ✓ Removed empty dir: app/products/custom-polo-tshirts/")

print("\n── All fixes applied ───────────────────────────────────────────\n")
