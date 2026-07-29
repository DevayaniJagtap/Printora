import ProductCarousel from '../../custom-polo-tshirt/components/ProductCarousel';
import { relatedProducts } from '../embroideredLaptopBagData';

export default function ELBRelatedProducts() {
  return (
    <ProductCarousel
      title="Related Products"
      eyebrow="More bag styles"
      items={relatedProducts}
    />
  );
}
