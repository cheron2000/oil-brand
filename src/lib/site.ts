const phone = (process.env.NEXT_PUBLIC_BUSINESS_PHONE ?? "8446361002").replace(/\D/g, "");
const whatsapp = (process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP ?? "918446361002").replace(/\D/g, "");
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const deploymentHost = process.env.VERCEL_URL;

export const siteConfig = {
  name: "Originals",
  shortName: "Originals",
  description: "Explore almond, safflower, sunflower and soybean oils from Originals, an edible oil brand based in Pune, Maharashtra. Contact us for product details, pack sizes and availability.",
  url: configuredSiteUrl || (deploymentHost ? `https://${deploymentHost}` : "https://example.com"),
  location: "Pune, Maharashtra, India",
  phoneDisplay: "8446361002",
  phoneHref: "tel:+91" + phone.replace(/^91/, ""),
  whatsappHref: "https://wa.me/" + whatsapp,
  whatsappHrefFor: (message: string) => "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message),
  mapSearchUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Pune, Maharashtra, India")
} as const;
