import type { Product } from "@/lib/products";

export function ProductArt({ product, large = false }: { product: Pick<Product, "name" | "colour">; large?: boolean }) {
  return (
    <div className={"product-art product-art--" + product.colour + (large ? " product-art--large" : "")} role="img" aria-label={product.name + " product illustration"}>
      <span className="art-seed art-seed--one" /><span className="art-seed art-seed--two" /><span className="art-seed art-seed--three" />
      <span className="oil-bottle"><span className="bottle-cap" /><span className="bottle-neck" /><span className="bottle-body">
        <span className="bottle-label"><small>YOUR OIL BRAND</small><strong>{product.name}</strong></span>
      </span></span>
      <span className="art-caption">ILLUSTRATIVE PRODUCT VISUAL</span>
    </div>
  );
}
