import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { getProducts } from "@/lib/products";
export const dynamic = "force-dynamic";
export const metadata:Metadata={title:"Our Edible Oils",description:"Explore almond, safflower, sunflower and soybean oils. Contact our Pune team for pricing, custom pack sizes and availability."};
export default async function ProductsPage(){const products=await getProducts();return <div className="page-shell"><section className="page-hero"><div className="container"><div className="eyebrow">THE PRODUCT RANGE</div><h1>Explore our <em>oils.</em></h1><p>Browse our products. For current fixed prices, custom pack sizes and specifications, send us an enquiry.</p></div></section><section className="section"><div className="container product-grid">{products.map(product=><ProductCard key={product.slug} product={product}/>)}</div></section></div>;}
