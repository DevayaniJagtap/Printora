import { notFound } from 'next/navigation';
import { getAdminCategoryOptions, getAdminProduct, updateProduct } from '@/actions/admin/products';
import ProductForm from '@/components/admin/ProductForm';

type Props = { params: Promise<{ categorySlug: string; productId: string }> };

export default async function EditProductPage({ params }: Props) {
  const { categorySlug, productId } = await params;

  const [product, categories] = await Promise.all([
    getAdminProduct(categorySlug, productId),
    getAdminCategoryOptions(),
  ]);

  if (!product) notFound();

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Edit Product</h1>
      <ProductForm
        categories={categories}
        initialValues={product}
        submitLabel="Save Changes"
        onSubmit={updateProduct.bind(null, categorySlug, productId)}
      />
    </div>
  );
}
