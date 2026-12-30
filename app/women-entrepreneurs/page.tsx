import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icon";
import { Photo } from "@/components/photo";
import { getSettings } from "@/lib/content/db";
import { getPage } from "@/lib/content/pages";
import { getEntreProgramTitles } from "@/lib/content/programs";
import { gmailComposeUrl } from "@/lib/email-links";

export const metadata: Metadata = {
  title: "Women Entrepreneurs",
  description:
    "Our Aspiring Entrepreneur program supports women, with a soft spot on those in the healing arts, as they pursue their passions and strengthen collaboration.",
};

export default async function WomenEntrepreneursPage() {
  const [page, settings, entreItems] = await Promise.all([
    getPage("women-entrepreneurs"),
    getSettings(),
    getEntreProgramTitles(),
  ]);
  return (
    <>
      <section className="page-hero bg-sage">
        <div className="container">
          <p className="crumbs">
            <Link href="/">{page.home_label}</Link> &nbsp;/&nbsp; {page.programs_label} &nbsp;/&nbsp; {page.crumb_label}
          </p>
          <h1>{page.hero_heading}</h1>
          <p className="lead">{page.hero_lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <p className="eyebrow">{page.program_label}</p>
              <h2>{page.program_heading}</h2>
              {page.body.split(/\n\n+/).filter(Boolean).map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
              <p>
                {page.program_note}
              </p>
              <Button
                href={gmailComposeUrl(
                  settings.email,
                  page.email_subject,
                )}
                className="mt-2"
              >
                {page.program_button} <Icon name="arrowRight" />
              </Button>
            </div>
            <div className="media">
              <div className="frame bordered">
                <Photo
                  src={page.program_image}
                  alt={page.program_alt}
                  ratio="4/3"
                  sizes="(max-width: 1000px) 100vw, 560px"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow center gold">{page.past_label}</p>
            <h2>{page.past_heading}</h2>
          </div>
          <div className="card card-pad" style={{ maxWidth: 560, marginInline: "auto" }}>
            <div
              className="frame"
              style={{ margin: "-30px -30px 24px", borderRadius: 0 }}
            >
              <Photo
                src={page.past_image}
                alt={page.past_alt}
                ratio="16/9"
                sizes="(max-width: 620px) 100vw, 560px"
              />
            </div>
            <span className="chip gold">
              <Icon name="storefront" />
            </span>
            <h3>{page.past_card}</h3>
            <ul className="checklist" style={{ marginTop: 14 }}>
              {entreItems.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title={page.cta_title} text={page.cta_text} deco="dove">
        <Button
          href={gmailComposeUrl(
            settings.email,
            page.email_subject,
          )}
          variant="gold"
          large
        >
          <Icon name="mail" /> {page.cta_contact}
        </Button>
        <Button href="/workshops" variant="ghost" large>
          {page.cta_current}
        </Button>
      </CtaBand>
    </>
  );
}
