/* ─────────────────────────────────────────────────────────────
   Printora – Custom Polo T-Shirts  ·  ApparelTemplate Data
   Adapts existing customPoloData into the normalized template format.
   ───────────────────────────────────────────────────────────── */

import type { ApparelTemplateData } from '@/app/components/templates/types';
import {
  breadcrumbs,
  galleryImages,
  product,
  detailTabs,
  detailedInfo,
  benefits,
  orderingSteps,
  deliveryPoints,
  countryOfOrigin,
  relatedProducts,
  frequentlyBoughtTogether,
  reviewSummary,
  reviews,
} from '@/app/(customer)/products/custom-polo-tshirt/customPoloData';

const customPoloTshirt: ApparelTemplateData = {
  meta: {
    title: 'Custom Polo T-Shirts – Printora',
    description:
      'Build polished branded polos with front, back and sleeve customisation. Premium 220 GSM cotton-poly blend, bulk-ready, from 1 unit.',
  },
  breadcrumbs,
  gallery:        galleryImages,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  product:        product as any,
  subBannerText:  product.subtitle,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  detailTabs:     detailTabs as any,
  detailedInfo,
  benefits,
  orderingSteps,
  deliveryPoints,
  countryOfOrigin,
  relatedProducts,
  frequentlyBoughtTogether,
  reviewSummary: {
    average:      reviewSummary.average,
    total:        reviewSummary.total,
    distribution: reviewSummary.distribution,
    fit:          reviewSummary.fit,
  },
  reviews: reviews.map((r) => ({
    id:       r.id,
    name:     r.name,
    rating:   r.rating,
    title:    r.title,
    body:     r.body,
    date:     r.date,
    verified: r.verified,
    fit:      r.fit,
  })),
};

export default customPoloTshirt;
