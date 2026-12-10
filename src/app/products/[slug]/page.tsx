import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactActions } from "@/components/contact-actions";
import { ProductArt } from "@/components/product-art";
import { getProductBySlug, products, formatPrice } from "@/lib/products";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return products.map((product)=>({slug:product.slug})); }

export async function generateMetadata({params}:Props): Promise<Metadata> {
  const {slug}=await params; const product=getProductBySlug(slug);
  if (!product) return {title:"Product not found"};
  return {title:product.name+" in Pune",description:product.summary+" Contact "+siteConfig.name+" for current pricing and availability."};
}

export default async function ProductPage({params}:Props) {
  const {slug}=await params; const product=getProductBySlug(slug); if (!product) notFound();
  const whatsappMessage = "Hello, I'm interested in your " + product.name + ". Please share the current price and available packaging sizes.";
  return <div className="page-shell">
    <div className="container breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/products">Our oils</Link><span>/</span><span>{product.name}</span></div>
    <section className="section product-detail"><div className="product-detail__visual"><ProductArt product={product} large/></div><div className="product-detail__copy">
      <div className="eyebrow">{product.category.toUpperCase()}</div><h1>{product.name}</h1><p className="product-detail__lead">{product.summary}</p>
      <div className="product-price-panel"><span>PRICE</span><strong>{formatPrice(product)}</strong><small>Contact us for the current fixed price and available pack sizes.</small></div>
      <div className="product-specs"><div><span>PACK SIZES</span><strong>{product.packSizes.join(", ")}</strong></div><div><span>AVAILABILITY</span><strong>Confirm with our team</strong></div></div>
      <ContactActions message={whatsappMessage}/>
    </div></section>
    <section className="section product-information"><div className="container product-information__grid"><div><div className="eyebrow">PRODUCT INFORMATION</div><h2>Details matter.</h2></div><div><p>{product.description}</p><p>{product.extractionNote}</p><p>For accurate information about ingredients, processing, storage and packaging, please contact our team.</p></div></div></section>
  </div>;
}
