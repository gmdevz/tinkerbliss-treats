import type { Product } from '../data/products';

function ProductCard({
  product,
  onAdd,
}: {
  product: Product;
  onAdd: (productId: string) => void;
}) {
  return (
    <article className="rounded-2xl bg-white p-4 ">
      <img
        src={product.image}
        alt=""
        loading="lazy"
        className="aspect-4/3 w-full rounded-xl object-cover"
      ></img>
      <h3 className="mt-3 font-heading text-xl font-bold text-cocoa">
        {product.name}
      </h3>
      <p className="mt-1 text-sm">
        {new Intl.NumberFormat('en-PH', {
          style: 'currency',
          currency: 'PHP',
        }).format(product.price)}
      </p>
      <button
        type="button"
        onClick={() => onAdd(product.id)}
        className="mt-3 min-h-11 rounded-full bg-cocoa px-4 text-sm font-semibold text-cream"
      >
        Add to bag
      </button>
    </article>
  );
}

export default ProductCard;
