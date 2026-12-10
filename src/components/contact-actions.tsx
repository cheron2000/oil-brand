import { siteConfig } from "@/lib/site";

type ContactActionsProps = { message?: string; compact?: boolean };

export function ContactActions({ message = "Hello, I would like to know more about your edible oil products, pricing and available pack sizes.", compact = false }: ContactActionsProps) {
  return (
    <div className={"contact-actions" + (compact ? " contact-actions--compact" : "")}>
      <a className="button button--dark" href={siteConfig.phoneHref}>Call us <span aria-hidden="true">↗</span></a>
      <a className="button button--outline" href={siteConfig.whatsappHrefFor(message)} target="_blank" rel="noreferrer">WhatsApp us <span aria-hidden="true">↗</span></a>
    </div>
  );
}
