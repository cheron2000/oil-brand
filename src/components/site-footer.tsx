import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { BrandMark } from "@/components/brand-mark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand-lockup brand-lockup--footer">
            <BrandMark />
            <span className="brand-copy"><strong>{siteConfig.shortName}</strong><small>OILS & EVERYDAY ESSENTIALS</small></span>
          </Link>
          <p>{siteConfig.description}</p>
        </div>
        <div>
          <h2>Explore</h2>
          <Link href="/products">Our oils</Link><Link href="/about">About us</Link><Link href="/our-process">Our process</Link><Link href="/quality">Quality information</Link>
        </div>
        <div>
          <h2>Get in touch</h2>
          <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
          <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">WhatsApp us</a>
          <a href="/contact">Send an enquiry</a>
          <span>{siteConfig.location}</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
        <Link href="/privacy-policy">Privacy policy</Link>
      </div>
    </footer>
  );
}
