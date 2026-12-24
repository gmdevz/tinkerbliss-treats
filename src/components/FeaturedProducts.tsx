import { products } from '../data/products';
import ProductCard from './ProductCard';

function FeaturedProducts({ onAdd }: { onAdd: (productId: string) => void }) {
  return (
    <section id="products">
      <h2 className="font-heading text-3xl font-bold text-cocoa ">
        Featured Cookies
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
