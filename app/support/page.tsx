import type { Metadata } from "next";
import { Button } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icon";
import { Photo } from "@/components/photo";
import { getSettings } from "@/lib/content/db";
import { getPage } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "Support Us",
  description:
    "When you donate to Anne's Haven, 100% of the money goes to keeping the doors open. Any size donation helps us survive for women and their children.",
};

const stats = [
  {
    chip: "gold round",
    icon: "heart",
    color: "var(--color-gold-600)",
  },
  {
    chip: "round",
    icon: "hands",
    color: "var(--color-green-700)",
  },
  {
    chip: "blue round",
    icon: "users",
    color: "var(--color-blue-700)",
  },
] as const;

export default async function SupportPage() {
  const [page, s] = await Promise.all([
    getPage("support"),
    getSettings(),
  ]);
  return (
    <>
      {/* Hero */}
      <section className="hero bg-sage">
        <div className="container-wide hero-grid">
          <div className="hero-copy">
            <p className="kicker">{page.hero_kicker}</p>
            <h1>{page.hero_heading}</h1>
            <p className="lead">{page.hero_lead}</p>
            <div className="hero-actions" style={{ marginTop: 26 }}>
              <Button href="#donate" variant="gold" large>
                <Icon name="heart" /> {page.donate_button}
              </Button>
              <Button href="/contact" variant="outline" large>
                {page.other_button}
              </Button>
            </div>
          </div>
          <div className="hero-media">
            <div className="frame bordered">
              <Photo
                src={page.hero_image}
                alt={page.hero_alt}
                ratio="4/5"
                sizes="(max-width: 1000px) 100vw, 560px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why give */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow center">{page.why_label}</p>
            <h2>{page.why_title}</h2>
            <p className="measure-center">{page.why_body}</p>
          </div>
          <div className="grid grid-3">
            {stats.map((stat, i) => (
              <div className="card card-pad center" key={stat.icon}>
                <span className={`chip ${stat.chip}`} style={{ marginInline: "auto" }}>
                  <Icon name={stat.icon} />
                </span>
                <h3 style={{ fontSize: "2.4rem", color: stat.color, margin: ".2em 0 0" }}>
                  {page[`stat_${i + 1}_figure`]}
                </h3>
                <p style={{ color: "var(--color-muted)", margin: 0 }}>{page[`stat_${i + 1}_body`]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donate */}
      <section className="section bg-green" id="donate">
        <div className="container center" style={{ maxWidth: 760 }}>
          <p className="eyebrow center" style={{ color: "var(--color-gold)" }}>
            {page.donation_label}
          </p>
          <h2 style={{ color: "#fff" }}>{page.donation_heading}</h2>
          <p style={{ color: "#cdddd3", fontSize: "1.15rem" }}>
            {page.donation_text}
          </p>
          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              justifyContent: "center",
              margin: "28px 0 22px",
            }}
          >
            {page.donation_options.split(/\r?\n/).map((a) => a.trim()).filter(Boolean).map((amt, i) => (
              <a className="btn btn-ghost" href={s.donate_url} target="_blank" rel="noopener noreferrer" key={i}>
                {amt}
              </a>
            ))}
          </div>
          <Button href={s.donate_url} variant="gold" large>
            <Icon name="gift" /> {page.online_button}
          </Button>
          <p style={{ color: "#a9c3b6", fontSize: ".88rem", marginTop: 14 }}>
            {page.receipt_note}
          </p>
        </div>
      </section>

      <CtaBand
        title={page.cta_title}
        text={page.cta_text}
        deco="gift"
      >
        <Button href="/get-involved" variant="gold" large>
          {page.cta_volunteer}
        </Button>
        <Button href="/funders" variant="ghost" large>
          {page.cta_funders}
        </Button>
      </CtaBand>
    </>
  );
}
