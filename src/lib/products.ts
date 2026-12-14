import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export type ProductImage = { url: string; path: string; alt: string };
export type ProductStatus = "draft" | "published";
export type Product = {
  id?: string; slug: string; name: string; category: string; summary: string; description: string;
  colour: "gold" | "green" | "rose" | "amber"; packSizes: string[]; price: number | null;
  priceUnit: string; extractionNote: string; status?: ProductStatus; images?: ProductImage[]; updatedAt?: string;
};
export const fallbackProducts: Product[] = [
  {slug:"almond-oil",name:"Almond Oil",category:"Nut oil",summary:"Almond oil with product details and pack options confirmed directly with our team.",description:"Ask us about our almond oil, available pack options and current pricing. We will confirm product specifications and availability directly.",colour:"rose",packSizes:["Custom pack sizes"],price:null,priceUnit:"litre",extractionNote:"Contact us to confirm the extraction and processing details for this product.",status:"published",images:[{url:"/images/products/almond-oil.webp",path:"/images/products/almond-oil.webp",alt:"Originals Almond Oil bottle"}]},
  {slug:"safflower-oil",name:"Safflower Oil",category:"Seed oil",summary:"Safflower oil with clear product information and pack options.",description:"Explore our safflower oil and contact us for current pricing, available pack sizes and product specifications.",colour:"gold",packSizes:["Custom pack sizes"],price:null,priceUnit:"litre",extractionNote:"Contact us to confirm the extraction and processing details for this product.",status:"published",images:[{url:"/images/products/safflower-oil.webp",path:"/images/products/safflower-oil.webp",alt:"Originals Safflower Oil bottle"}]},
  {slug:"sunflower-oil",name:"Sunflower Oil",category:"Seed oil",summary:"Sunflower oil with straightforward product information and direct customer support.",description:"Ask about our sunflower oil for current pricing, custom pack sizes and availability. Our team will help before you decide.",colour:"amber",packSizes:["Custom pack sizes"],price:null,priceUnit:"litre",extractionNote:"Contact us to confirm the extraction and processing details for this product.",status:"published",images:[{url:"/images/products/sunflower-oil.webp",path:"/images/products/sunflower-oil.webp",alt:"Originals Sunflower Oil bottle"}]},
  {slug:"soybean-oil",name:"Soybean Oil",category:"Seed oil",summary:"Soybean oil with pricing and packaging details shared directly by our team.",description:"Contact us to enquire about soybean oil, available pack options, product specifications and current availability.",colour:"green",packSizes:["Custom pack sizes"],price:null,priceUnit:"litre",extractionNote:"Contact us to confirm the extraction and processing details for this product.",status:"published",images:[{url:"/images/products/soybean-oil.webp",path:"/images/products/soybean-oil.webp",alt:"Originals Soybean Oil bottle"}]},
  {slug:"coconut-oil",name:"Coconut Oil",category:"Nut oil",summary:"Coconut oil with product details and pack options confirmed directly with our team.",description:"Contact us to enquire about coconut oil, available pack options, product specifications and current availability.",colour:"gold",packSizes:["Custom pack sizes"],price:null,priceUnit:"litre",extractionNote:"Contact us to confirm the extraction and processing details for this product.",status:"published",images:[{url:"/images/products/coconut-oil.webp",path:"/images/products/coconut-oil.webp",alt:"Originals Coconut Oil bottle"}]}
];
type DbProduct = {id:string;slug:string;name:string;category:string;summary:string;description:string;colour:Product["colour"];pack_sizes:string[];price:number|null;price_unit:string;extraction_note:string;status:ProductStatus;images:ProductImage[];updated_at:string};
function fromDb(row:DbProduct):Product{return{id:row.id,slug:row.slug,name:row.name,category:row.category,summary:row.summary,description:row.description,colour:row.colour,packSizes:row.pack_sizes??[],price:row.price,priceUnit:row.price_unit,extractionNote:row.extraction_note,status:row.status,images:row.images??[],updatedAt:row.updated_at};}
export async function getProducts(options:{includeDrafts?:boolean}={}):Promise<Product[]>{
  if(!isSupabaseConfigured())return fallbackProducts;
  try{const supabase=await createClient();let query=supabase.from("products").select("*").order("updated_at",{ascending:false});if(!options.includeDrafts)query=query.eq("status","published");const{data,error}=await query;if(error)throw error;return(data as DbProduct[]).map(fromDb);}
  catch(error){console.error("Could not load products from Supabase:",error);return options.includeDrafts?[]:fallbackProducts;}
}
export async function getProductBySlug(slug:string):Promise<Product|undefined>{return(await getProducts()).find((product)=>product.slug===slug);}
export function formatPrice(product:Product){if(product.price===null)return"Price to be added";return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR"}).format(product.price)+" / "+product.priceUnit;}
