/* ─────────────────────────────────────────────────────────────
   Printora – Visiting Cards  ·  PrintingTemplate Data
   Adapts existing visitingCardsData into the normalized template format.
   ───────────────────────────────────────────────────────────── */

import type { PrintingTemplateData } from '@/app/components/templates/types';
import {
  breadcrumbs,
  galleryImages,
  product,
  paperStockOptions,
  cornerOptions,
  quantityTiers,
  popularTemplates,
  relatedProducts,
  frequentlyBoughtTogether,
  reviewSummary,
  reviews,
  faqs,
} from '@/app/(customer)/products/visiting-cards/visitingCardsData';

const visitingCards: PrintingTemplateData = {
  meta: {
    title: 'Standard Visiting Cards – Printora',
    description:
      'Order premium visiting cards with full-colour two-sided printing, multiple paper stocks and fast delivery. From ₹200 for 100 cards.',
  },
  breadcrumbs,
  gallery: galleryImages,
  product,
  materialOptions: paperStockOptions,
  finishOptions:   cornerOptions,
  quantityTiers,
  popularTemplates,
  infoSection: {
    eyebrow:     'Why Printora',
    heading:     'Visiting Cards That Make Every First Impression Count',
    description:
      'Your visiting card is often the first physical touchpoint someone has with your brand. That is why every Printora visiting card is produced on carefully sourced paper stocks, printed with precision offset colour, and finished with a digital proof review before any production run begins.',
    features: [
      { heading: '5 Paper Stocks',   body: 'From standard 350 GSM glossy to ultra-premium 450 GSM — pick the weight that matches your brand.' },
      { heading: 'Precision Colour', body: 'Full-colour printing on both sides ensures your brand colours reproduce faithfully at 300 DPI or higher.' },
      { heading: 'Rounded Corners',  body: 'A 3 mm corner radius option adds a modern, premium touch at no significant extra cost.' },
      { heading: 'Bulk Savings',     body: 'Per-card pricing drops from ₹2.00 at 100 units to ₹1.10 at 5,000 — the more you order, the more you save.' },
    ],
    promoImage: '/images/visiting-cards/luxury-visiting-card.jpg',
  },
  relatedProducts,
  frequentlyBoughtTogether,
  reviewSummary: {
    average:      reviewSummary.average,
    total:        reviewSummary.total,
    distribution: reviewSummary.distribution,
  },
  reviews: reviews.map((r) => ({
    id:       r.id,
    name:     r.name,
    rating:   r.rating,
    title:    r.title,
    body:     r.body,
    date:     r.date,
    verified: r.verified,
    response: r.response,
  })),
  faqs,
};

export default visitingCards;
