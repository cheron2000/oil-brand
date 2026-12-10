import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { ContactActions } from "@/components/contact-actions";
import { products } from "@/lib/products";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  return <>
    <section className="hero"><div className="container hero-grid">
      <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot" /> MADE FOR EVERYDAY COOKING</div>
        <h1>Good oil.<br /><em>Clear choices.</em></h1>
        <p className="hero-description">Explore our range of edible oils, learn about each product and speak directly with our team for pricing, pack sizes and availability.</p>
        <div className="hero-actions"><Link className="button button--dark" href="/products">Explore our oils <span>→</span></Link><a className="button button--outline" href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">WhatsApp enquiry</a></div>
        <div className="hero-location">⌖ &nbsp; Based in {siteConfig.location}</div>
      </div>
      <div className="hero-visual"><div className="hero-orbit hero-orbit--one"/><div className="hero-orbit hero-orbit--two"/><div className="hero-sun"/>
        <div className="hero-bottle"><span className="hero-bottle-cap"/><span className="hero-bottle-neck"/><span className="hero-bottle-label"><small>YOUR OIL BRAND</small><strong>Everyday<br/>essentials</strong><i>PURE & SIMPLE</i></span></div>
        <span className="hero-stamp">MADE WITH<br/>CARE</span><span className="hero-visual-note">ILLUSTRATIVE VISUAL — REPLACE WITH REAL PRODUCT PHOTOGRAPHY</span>
      </div>
    </div></section>
    <section className="intro-strip"><div className="container intro-strip__inner"><span>Almond oil</span><i/><span>Safflower oil</span><i/><span>Sunflower oil</span><i/><span>Soybean oil</span></div></section>
    <section className="section"><div className="container">
      <div className="section-heading"><div><div className="eyebrow">OUR PRODUCT RANGE</div><h2>Oils for your<br/><em>everyday needs.</em></h2></div><div className="section-heading__side"><p>Browse our range. Select a product to see more information or contact us directly.</p><Link className="text-link" href="/products">View all oils →</Link></div></div>
      <div className="product-grid">{products.map((product)=><ProductCard key={product.slug} product={product}/>)}</div>
    </div></section>
    <section className="process-section section"><div className="container process-grid"><div className="process-art"><div className="process-ring"><span>SEEDS</span><b>→</b><span>OIL</span></div><div className="process-art__note">OUR WORK<br/>STARTS WITH<br/>THE DETAILS.</div></div>
      <div className="process-copy"><div className="eyebrow">A LITTLE ABOUT OUR WORK</div><h2>Know what goes<br/>into <em>your oil.</em></h2><p>We believe customers should be able to ask clear questions and get straightforward answers. Learn about our products, packaging and production process, then speak to us directly.</p><Link className="button button--dark" href="/our-process">Discover our process →</Link></div>
    </div></section>
    <section className="section"><div className="container"><div className="section-heading section-heading--center"><div className="eyebrow">A STRAIGHTFORWARD EXPERIENCE</div><h2>Product details.<br/><em>Personal assistance.</em></h2></div>
      <div className="value-grid"><article><span className="value-number">01</span><h3>Know the product</h3><p>Find product information and ask us about specifications before making a decision.</p></article><article><span className="value-number">02</span><h3>Ask about pricing</h3><p>Get the current fixed price and available pack sizes directly from our team.</p></article><article><span className="value-number">03</span><h3>Speak to a person</h3><p>Call us or start a WhatsApp conversation. We handle every enquiry personally.</p></article></div>
    </div></section>
    <section className="enquiry-section section" id="contact"><div className="container enquiry-grid enquiry-grid--direct"><div className="enquiry-copy"><div className="eyebrow">LET&apos;S TALK OIL</div><h2>Have a question?<br/><em>We are listening.</em></h2><p>Speak directly with our team for product details, pricing, available pack sizes and current availability.</p><div className="contact-details"><a href={siteConfig.phoneHref}><span>CALL US</span>{siteConfig.phoneDisplay}</a><a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer"><span>WHATSAPP</span>Start a conversation ↗</a></div></div>
      <div className="direct-contact-card"><div className="eyebrow">CHOOSE HOW TO REACH US</div><h3>We&apos;re one call or message away.</h3><p>Choose your preferred way to ask about our products. WhatsApp opens with a ready-to-send message.</p><ContactActions/></div>
    </div></section>
  </>;
}
