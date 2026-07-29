import type { CategoryPageData } from '@/types/category-page';

import Breadcrumbs from './Breadcrumbs';
import CategoryHero from './CategoryHero';
import CatalogSection from './CatalogSection';
import CategoryDescription from './CategoryDescription';
import FeaturesSection from './FeaturesSection';
import BusinessCollections from './BusinessCollections';
import PrintingMethodsSection from './PrintingMethodsSection';
import ColorPaletteSection from './ColorPaletteSection';
import SizeGuideSection from './SizeGuideSection';
import TestimonialsSection from './TestimonialsSection';
import BrandSliderSection from './BrandSliderSection';
import FAQSection from './FAQSection';
import CTASection from './CTASection';

export default function UniversalCategoryPage({ data }: { data: CategoryPageData }) {
  // The hero's own `image`/`imageAlt` fields can lag behind the catalog (old
  // stock photo left over from an earlier data pass). The product grid below
  // is always current, so use the first listed product's imageUrl/imageAlt —
  // the same image already shown on the listing card — as the single source
  // of truth for the hero photo whenever a product is available.
  const heroProduct = data.products[0];
  const heroData = heroProduct
    ? { ...data.hero, image: heroProduct.imageUrl, imageAlt: heroProduct.imageAlt ?? data.hero.imageAlt }
    : data.hero;

  return (
    <main className="min-h-screen bg-white">
      {/* Breadcrumbs */}
      <div className="mx-auto max-w-[1700px] px-4 pt-5 sm:px-6 lg:px-8">
        <Breadcrumbs items={data.breadcrumb} />
      </div>

      {/* Hero */}
      <CategoryHero data={heroData} />

      {/* Brand Slider (if provided — shown early, after hero) */}
      {data.brandSlider && <BrandSliderSection data={data.brandSlider} />}

      {/* Business / Industry Collections */}
      {data.businessCollections && <BusinessCollections data={data.businessCollections} />}

      {/* Product Catalog + Filters */}
      <CatalogSection
        filters={data.filters}
        products={data.products}
        categorySlug={data.slug}
      />

      {/* Description / SEO text */}
      {data.descriptionSection && <CategoryDescription data={data.descriptionSection} />}

      {/* Why Choose / Features */}
      {data.features && <FeaturesSection data={data.features} />}

      {/* Printing Methods */}
      {data.printingMethods && <PrintingMethodsSection data={data.printingMethods} />}

      {/* Colour Palette */}
      {data.colorPalette && <ColorPaletteSection data={data.colorPalette} />}

      {/* Size Guide */}
      {data.sizeGuide && <SizeGuideSection data={data.sizeGuide} />}

      {/* Testimonials */}
      {data.testimonials && <TestimonialsSection data={data.testimonials} />}

      {/* FAQ */}
      {data.faqs.length > 0 && <FAQSection faqs={data.faqs} />}

      {/* CTA */}
      {data.cta && <CTASection data={data.cta} />}
    </main>
  );
}
