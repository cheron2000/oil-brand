import type { Metadata } from "next";
import { LeadForm } from "@/components/lead-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {title:"Contact & Enquiries",description:"Contact our Pune edible oil business for product pricing, custom pack sizes and availability."};

export default function ContactPage() {
  return <div className="page-shell"><section className="page-hero"><div className="container"><div className="eyebrow">CONTACT OUR TEAM</div><h1>Let's start a<br/><em>conversation.</em></h1><p>Tell us which oil you are interested in. We will get back to you with product information, pricing and availability.</p></div></section>
    <section className="section contact-page"><div className="container contact-page__grid"><aside className="contact-panel"><div className="eyebrow">DIRECT CONTACT</div><a href={siteConfig.phoneHref}><span>PHONE</span>{siteConfig.phoneDisplay}</a><a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer"><span>WHATSAPP</span>Start a chat ↗</a><div><span>LOCATION</span>{siteConfig.location}</div><a href={siteConfig.mapSearchUrl} target="_blank" rel="noreferrer"><span>MAP SEARCH</span>Find us on Google Maps ↗</a></aside>
      <div className="enquiry-card"><div className="enquiry-card__top"><strong>Send us an enquiry</strong><span>Fields marked * are required</span></div><LeadForm source="contact-page"/></div>
    </div></section></div>;
}
