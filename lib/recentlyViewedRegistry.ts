import 'server-only';

/* ─────────────────────────────────────────────────────────────
   Printora – Recently Viewed: pathname → product resolver
   There is no single catalog covering every product detail page in
   this project — each bespoke static page owns its own local data
   file. Rather than adding tracking code to every product page
   (which the feature must not require), this one file knows how to
   resolve *any* product route to the metadata "Recently Viewed"
   needs. New products added through /products/[slug] (productRegistry)
   or /customize/[slug] (the shared product-pages.json catalog)
   resolve automatically; the handful of bespoke static pages are
   mapped explicitly below.
   ───────────────────────────────────────────────────────────── */

import { parsePriceString } from './cart';
import type { RecentlyViewedInput } from './recentlyViewed';

import { findProductBySlug } from '@/actions/catalog';
import { productRegistry } from '@/app/data/templateMapping';
import { dressShirtProducts } from '@/app/data/products/customDressShirts';

import { product as poloProduct, galleryImages as poloGallery } from '@/app/(customer)/products/custom-polo-tshirt/customPoloData';
import {
  product as vcProduct,
  galleryImages as vcGallery,
  quantityTiers as vcQuantityTiers,
} from '@/app/(customer)/products/visiting-cards/visitingCardsData';
import { product as elbProduct, galleryImages as elbGallery } from '@/app/(customer)/products/embroidered-laptop-bags/embroideredLaptopBagData';

/** Returns the "Recently Viewed" metadata for whatever product lives at `pathname`, or null if it isn't a product detail page. */
export async function resolveProductFromPathname(pathname: string): Promise<RecentlyViewedInput | null> {
  const path = pathname.split('?')[0].replace(/\/+$/, '') || '/';

  if (path === '/products/custom-polo-tshirt' || path === '/products/custom-polo-tshirts') {
    return {
      productId: poloProduct.sku,
      slug: 'custom-polo-tshirt',
      title: poloProduct.title,
      category: 'Clothing, Caps & Bags',
      image: poloGallery[0]?.src ?? '',
      price: parsePriceString(poloProduct.price),
      route: '/products/custom-polo-tshirt',
    };
  }

  if (path === '/products/visiting-cards') {
    return {
      productId: vcProduct.sku,
      slug: 'visiting-cards',
      title: vcProduct.title,
      category: 'Visiting Cards',
      image: vcGallery[0]?.src ?? '',
      price: vcQuantityTiers[0]?.basePrice ?? 0,
      route: '/products/visiting-cards',
    };
  }

  if (path === '/products/embroidered-laptop-bags') {
    return {
      productId: elbProduct.sku,
      slug: 'embroidered-laptop-bags',
      title: elbProduct.title,
      category: 'Clothing, Caps & Bags',
      image: elbGallery[0]?.src ?? '',
      price: parsePriceString(elbProduct.price),
      route: '/products/embroidered-laptop-bags',
    };
  }

  const dressShirtMatch = path.match(/^\/products\/custom-dress-shirts\/(.+)$/);
  if (dressShirtMatch) {
    const shirt = dressShirtProducts.find((p) => p.slug === dressShirtMatch[1]);
    if (!shirt) return null;
    return {
      productId: shirt.id,
      slug: shirt.slug,
      title: shirt.name,
      category: 'Clothing, Caps & Bags',
      image: shirt.imageUrl,
      price: shirt.price,
      route: `/products/custom-dress-shirts/${shirt.slug}`,
    };
  }

  // Generic /products/[slug] route — covers any slug registered in
  // productRegistry that doesn't have its own static folder above
  // (any future product added there).
  const productSlugMatch = path.match(/^\/products\/([^/]+)$/);
  if (productSlugMatch) {
    const slug = productSlugMatch[1];
    const entry = productRegistry[slug];
    if (!entry) return null;

    const category = entry.data.breadcrumbs[entry.data.breadcrumbs.length - 1]?.label ?? 'Printora';
    const image = entry.data.gallery[0]?.src ?? '';
    const route = `/products/${slug}`;

    if (entry.template === 'printing') {
      const { product, quantityTiers } = entry.data;
      return {
        productId: product.sku,
        slug,
        title: product.title,
        category,
        image,
        price: quantityTiers?.[0]?.basePrice ?? 0,
        route,
      };
    }

    const { product } = entry.data;
    return {
      productId: product.sku,
      slug,
      title: product.title,
      category,
      image,
      price: parsePriceString(product.price),
      route,
    };
  }

  // /customize/[slug] — the universal catalog-backed customizer.
  const customizeMatch = path.match(/^\/customize\/([^/]+)$/);
  if (customizeMatch) {
    const found = await findProductBySlug(customizeMatch[1]);
    if (!found) return null;
    const slug = found.product.slug ?? found.product.id;
    return {
      productId: found.product.id,
      slug,
      title: found.product.name,
      category: found.categoryLabel,
      image: found.product.imageUrl,
      price: found.product.price,
      route: `/customize/${slug}`,
    };
  }

  return null;
}
