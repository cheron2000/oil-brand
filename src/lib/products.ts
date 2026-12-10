export type Product = {
  slug: string; name: string; category: string; summary: string; description: string;
  colour: "gold" | "green" | "rose" | "amber"; packSizes: string[];
  price: number | null; priceUnit: string; extractionNote: string;
};

export const products: Product[] = [
  {slug:"almond-oil",name:"Almond Oil",category:"Nut oil",summary:"Almond oil with product details and pack options confirmed directly with our team.",description:"Ask us about our almond oil, available pack options and current pricing. We will confirm product specifications and availability directly.",colour:"rose",packSizes:["Custom pack sizes"],price:null,priceUnit:"litre",extractionNote:"Contact us to confirm the extraction and processing details for this product."},
  {slug:"safflower-oil",name:"Safflower Oil",category:"Seed oil",summary:"Safflower oil with clear product information and pack options.",description:"Explore our safflower oil and contact us for current pricing, available pack sizes and product specifications.",colour:"gold",packSizes:["Custom pack sizes"],price:null,priceUnit:"litre",extractionNote:"Contact us to confirm the extraction and processing details for this product."},
  {slug:"sunflower-oil",name:"Sunflower Oil",category:"Seed oil",summary:"Sunflower oil with straightforward product information and direct customer support.",description:"Ask about our sunflower oil for current pricing, custom pack sizes and availability. Our team will help before you decide.",colour:"amber",packSizes:["Custom pack sizes"],price:null,priceUnit:"litre",extractionNote:"Contact us to confirm the extraction and processing details for this product."},
  {slug:"soybean-oil",name:"Soybean Oil",category:"Seed oil",summary:"Soybean oil with pricing and packaging details shared directly by our team.",description:"Contact us to enquire about soybean oil, available pack options, product specifications and current availability.",colour:"green",packSizes:["Custom pack sizes"],price:null,priceUnit:"litre",extractionNote:"Contact us to confirm the extraction and processing details for this product."}
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(product: Product) {
  if (product.price === null) return "Price to be added";
  return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR"}).format(product.price) + " / " + product.priceUnit;
}
