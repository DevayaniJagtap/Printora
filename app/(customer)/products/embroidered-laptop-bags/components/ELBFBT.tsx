import ProductCarousel from '../../custom-polo-tshirt/components/ProductCarousel';
import { frequentlyBoughtTogether } from '../embroideredLaptopBagData';

export default function ELBFBT() {
  return (
    <ProductCarousel
      title="Frequently Bought Together With This Product"
      eyebrow="Complete the bundle"
      items={frequentlyBoughtTogether}
    />
  );
}
