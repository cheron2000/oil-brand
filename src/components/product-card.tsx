import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/products";
import { ProductArt } from "@/components/product-art";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link href={"/products/" + product.slug} className="product-card__image" aria-label={"View " + product.name}>
        <ProductArt product={product} />
      </Link>
      <div className="product-card__body">
        <div className="product-card__eyebrow">{product.category}</div>
        <h3><Link href={"/products/" + product.slug}>{product.name}</Link></h3>
        <p>{product.summary}</p>
        <div className="product-card__meta"><span>{formatPrice(product)}</span><span>{product.packSizes[0]}</span></div>
        <Link className="text-link" href={"/products/" + product.slug}>View product <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
