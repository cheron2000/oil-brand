import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { BrandMark } from "@/components/brand-mark";

const links = [
  { href: "/products", label: "Our oils" },
  { href: "/about", label: "About" },
  { href: "/our-process", label: "Our process" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand-lockup" aria-label={siteConfig.name + " home"}>
          <BrandMark />
          <span className="brand-copy"><strong>{siteConfig.shortName}</strong><small>OILS & EVERYDAY ESSENTIALS</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
        </nav>
        <a className="button button--small button--dark header-cta" href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">Enquire now <span aria-hidden="true">↗</span></a>
      </div>
      <nav className="mobile-nav container" aria-label="Mobile navigation">
        {links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
      </nav>
    </header>
  );
}
