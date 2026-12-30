import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icon";
import { Photo } from "@/components/photo";
import { getPage } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "About",
  description:
    "Anne's Haven is a 501(c)(3) woman-founded peace center. Our mission, our values, what we do, and the story of Anne McNicholas-Giangrasse.",
};

const values = [
  {
    chip: "",
    icon: "handshake",
    titleField: "connection_title",
    bodyField: "connection_body",
  },
  {
    chip: "gold",
    icon: "hands",
    titleField: "collaboration_title",
    bodyField: "collaboration_body",
  },
  {
    chip: "blue",
    icon: "sparkles",
    titleField: "empowerment_title",
    bodyField: "empowerment_body",
  },
  {
    chip: "",
    icon: "sun",
    titleField: "resurrection_title",
    bodyField: "resurrection_body",
  },
] as const;

const left = { justifyContent: "flex-start" } as const;

export default async function AboutPage() {
  const page = await getPage("about");
  return (
    <>
      <section className="page-hero bg-sage">
        <div className="container">
          <p className="crumbs">
            <Link href="/">{page.home_label}</Link> &nbsp;/&nbsp; {page.crumb_label}
          </p>
          <h1>{page.hero_heading}</h1>
          <p className="lead">{page.hero_lead}</p>
        </div>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <p className="eyebrow">{page.mission_label}</p>
              <h2>{page.mission_title}</h2>
              <p>{page.mission_body_1}</p>
              <p>{page.mission_body_2}</p>
              <div className="grid grid-2" style={{ marginTop: 26, gap: 12 }}>
                <div className="tag" style={left}>
                  <Icon name="shield" /> {page.mission_tag_1}
                </div>
                <div className="tag gold" style={left}>
                  <Icon name="users" /> {page.mission_tag_2}
                </div>
                <div className="tag blue" style={left}>
                  <Icon name="gradCap" /> {page.mission_tag_3}
                </div>
                <div className="tag" style={left}>
                  <Icon name="sprout" /> {page.mission_tag_4}
                </div>
              </div>
            </div>
            <div className="media">
              <div className="frame bordered">
                <Photo
                  src={page.mission_image}
                  alt={page.mission_alt}
                  ratio="1/1"
                  sizes="(max-width: 1000px) 100vw, 560px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-blue">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow center">{page.values_label}</p>
            <h2>{page.values_title}</h2>
          </div>
          <div className="grid grid-4">
            {values.map((v) => (
              <div className="card card-pad" key={v.titleField}>
                <span className={`chip ${v.chip}`.trim()}>
                  <Icon name={v.icon} />
                </span>
                <h3 style={{ fontSize: "1.25rem" }}>{page[v.titleField]}</h3>
                <p style={{ color: "var(--color-muted)", fontSize: ".96rem", margin: 0 }}>
                  {page[v.bodyField]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="section">
        <div className="container">
          <div className="split media-left">
            <div className="media">
              <div className="frame bordered">
                <Photo
                  src={page.work_image}
                  alt={page.work_alt}
                  ratio="4/3"
                  sizes="(max-width: 1000px) 100vw, 560px"
                />
              </div>
            </div>
            <div>
              <p className="eyebrow">{page.work_label}</p>
              <h2>{page.work_heading}</h2>
              <p>{page.aspiring_body}</p>
              <p>{page.peace_programs_body}</p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 22 }}>
                <Button href="/women-entrepreneurs">
                  {page.entrepreneurs_link} <Icon name="arrowRight" />
                </Button>
                <Button href="/peace-education" variant="outline">
                  {page.peace_link}
                </Button>
                <Button href="/workshops" variant="outline">
                  {page.workshops_link}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Anne */}
      <section className="section bg-cream">
        <div className="container">
          <div className="split">
            <div>
              <p className="eyebrow gold">{page.anne_label}</p>
              <h2>{page.anne_heading}</h2>
              <p>
                {page.anne_1}
              </p>
              <p>
                {page.anne_2}
              </p>
              <p>
                {page.anne_3}
              </p>
              <p className="tag gold" style={{ marginTop: 8 }}>
                <Icon name="star" /> {page.award}
              </p>
            </div>
            <div className="media">
              <div
                className="frame bordered"
                style={{ maxWidth: 420, marginInline: "auto" }}
              >
                <Photo
                  src={page.anne_image}
                  alt={page.anne_alt}
                  ratio="1/1"
                  sizes="(max-width: 1000px) 100vw, 420px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title={page.cta_title}
        text={page.cta_text}
        deco="dove"
      >
        <Button href="/support" variant="gold" large>
          <Icon name="heart" /> {page.support_button}
        </Button>
        <Button href="/get-involved" variant="ghost" large>
          {page.volunteer_button}
        </Button>
      </CtaBand>
    </>
  );
}
