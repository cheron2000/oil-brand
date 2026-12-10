import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/products";
import { siteConfig } from "@/lib/site";
export default async function sitemap():Promise<MetadataRoute.Sitemap>{const routes=["","/products","/about","/our-process","/quality","/contact","/privacy-policy"];const pages=routes.map(route=>({url:new URL(route,siteConfig.url).toString(),lastModified:new Date(),changeFrequency:"monthly" as const,priority:route===""?1:0.7}));const products=await getProducts();const productPages=products.map(product=>({url:new URL("/products/"+product.slug,siteConfig.url).toString(),lastModified:product.updatedAt?new Date(product.updatedAt):new Date(),changeFrequency:"monthly" as const,priority:0.8}));return[...pages,...productPages];}
