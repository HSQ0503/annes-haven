import Link from "next/link";
import { Brand } from "@/components/brand";
import { Icon, type IconName } from "@/components/icon";
import { NewsletterForm } from "@/components/newsletter-form";
import { getPage } from "@/lib/content/pages";
import { footerLinks } from "@/lib/site";
import { getSettings } from "@/lib/content/db";

export async function Footer() {
  const [s, copy] = await Promise.all([getSettings(), getPage("shared")]);
  const phoneHref = `tel:${s.phone.replace(/[^\d]/g, "")}`;
  const socials: { label: string; icon: IconName; href: string }[] = [
    { label: "Instagram", icon: "instagram", href: s.instagram_url },
    { label: "Facebook", icon: "facebook", href: s.facebook_url },
    { label: "YouTube", icon: "youtube", href: s.youtube_url },
    { label: "LinkedIn", icon: "linkedin", href: s.linkedin_url },
  ].filter((x) => x.href.trim());

  return (
    <footer className="site-footer">
      <div className="plank-rail wood" aria-hidden="true" />
      <div className="container-wide footer-main">
        <div className="footer-brand">
          <Brand logo={copy.logo} tagline={copy.tagline} />
          <p>{copy.about}</p>
          <div className="socials">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name={s.icon} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4>{copy.explore}</h4>
          <ul className="footer-links">
            {footerLinks.explore.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{copy["explore" + l.href]}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>{copy.connect}</h4>
          <ul className="footer-links">
            {footerLinks.connect.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{copy["connect" + l.href]}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-reach">
          <h4>{copy.reach}</h4>
          <div className="foot-contact">
            <div className="row">
              <Icon name="mapPin" />
              <span>
                {s.address_street}
                <br />
                {s.address_city}
              </span>
            </div>
            <div className="row">
              <Icon name="phone" />
              <a href={phoneHref}>{s.phone}</a>
            </div>
            <div className="row">
              <Icon name="mail" />
              <a href={`mailto:${s.email}`}>{s.email}</a>
            </div>
          </div>
          <NewsletterForm prompt={copy.newsletter} />
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container-wide in">
          <span>
            © {s.footer_year}{" "}{copy.credit}
          </span>
          <span className="tag-line">{s.footer_tagline}</span>
        </div>
      </div>
    </footer>
  );
}
