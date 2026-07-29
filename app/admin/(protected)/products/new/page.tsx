import { addProduct, getAdminCategoryOptions } from '@/actions/admin/products';
import ProductForm from '@/components/admin/ProductForm';

export default async function NewProductPage() {
  const categories = await getAdminCategoryOptions();

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Add Product</h1>
      <ProductForm categories={categories} submitLabel="Add Product" onSubmit={addProduct} />
    </div>
  );
}
