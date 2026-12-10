import type { Metadata } from "next";
import { ContactActions } from "@/components/contact-actions";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {title:"Contact & Enquiries",description:"Call or WhatsApp our Pune edible oil business for product pricing, pack sizes and availability."};

export default function ContactPage() {
  return <div className="page-shell"><section className="page-hero"><div className="container"><div className="eyebrow">CONTACT OUR TEAM</div><h1>Let&apos;s start a<br/><em>conversation.</em></h1><p>For product information, pricing and availability, contact our team directly by phone or WhatsApp.</p></div></section>
    <section className="section contact-page"><div className="container contact-page__grid contact-page__grid--direct"><aside className="contact-panel"><div className="eyebrow">DIRECT CONTACT</div><a href={siteConfig.phoneHref}><span>PHONE</span>{siteConfig.phoneDisplay}</a><a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer"><span>WHATSAPP</span>Start a chat ↗</a><div><span>LOCATION</span>{siteConfig.location}</div><a href={siteConfig.mapSearchUrl} target="_blank" rel="noreferrer"><span>MAP SEARCH</span>Find us on Google Maps ↗</a></aside>
      <div className="direct-contact-card direct-contact-card--light"><div className="eyebrow">HOW CAN WE HELP?</div><h2>Talk to a real person.</h2><p>Call us for a quick conversation, or send a WhatsApp message with the product you&apos;re interested in. We&apos;ll share current pricing, packaging options and availability.</p><ContactActions message="Hello, I found your website and would like to know more about your edible oil products, pricing and available pack sizes."/></div>
    </div></section></div>;
}
