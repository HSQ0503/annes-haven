import type { Metadata } from "next";
import { Button } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { Icon, type IconName } from "@/components/icon";
import { Photo } from "@/components/photo";
import { getVolunteerRoles } from "@/lib/content/db";
import { getPage } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "Volunteer With Us",
  description:
    "Join Anne's Haven as a volunteer. Create safe spaces, build relationships, educate, and promote personal growth in support of women entrepreneurs and peace.",
};

type RoleCard = { icon: IconName; title: string; body: string; items: string[]; link: string };

const ROLES_FALLBACK: Omit<RoleCard, "link">[] = [
  { icon: "handshake", title: "Partnerships Lead", body: "Build meaningful relationships with community organizations, businesses, and people who share Anne's Haven's mission.", items: ["Partner outreach", "Relationship building", "Community engagement"] },
  { icon: "book", title: "Grant Research & Writing Assistant", body: "Support fundraising by researching aligned opportunities and helping craft clear, compelling grant proposals.", items: ["Grant research", "Draft writing support", "Donor reporting"] },
  { icon: "calendar", title: "Program & Events Admin", body: "Help plan and organize programs and events that empower, connect, and inspire.", items: ["Event coordination", "Logistics & scheduling", "Administrative support"] },
  { icon: "megaphone", title: "Social Media & Marketing Manager", body: "Amplify Anne's Haven's voice and welcome more people into the community through thoughtful, creative marketing.", items: ["Content creation", "Social media strategy", "Campaign management"] },
  { icon: "users", title: "Volunteer Coordinator", body: "Recruit, welcome, and support volunteers so everyone has a positive and meaningful experience.", items: ["Volunteer onboarding", "Engagement & retention", "Communication"] },
];

const TONES = ["", "gold", "blue"];
const APPLY_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfje4iSaZ8R62BQXrEao3J7M0CClkB_8TOv2StJZ9PhYyjRzQ/viewform?usp=header";

function roleAnchor(title: string) {
  return `role-${title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;
}

export default async function GetInvolvedPage() {
  const [page, dbRoles] = await Promise.all([
    getPage("get-involved"),
    getVolunteerRoles(),
  ]);
  const applyHref = page.apply_url || APPLY_URL;
  const roles: RoleCard[] = dbRoles.length
    ? dbRoles.map((r) => ({
        icon: (r.icon || "users") as IconName,
        title: r.title,
        body: r.body ?? "",
        items: r.items ?? [],
        link: r.description_url || `#${roleAnchor(r.title)}`,
      }))
    : ROLES_FALLBACK.map((r) => ({
        ...r,
        link: `#${roleAnchor(r.title)}`,
      }));

  const features: { icon: IconName; label: string }[] = [
    { icon: "sparkles", label: page.feature_sparkles },
    { icon: "sprout", label: page.feature_sprout },
    { icon: "globe", label: page.feature_globe },
    { icon: "dove", label: page.feature_dove },
  ];

  const missionIcons: { icon: IconName; label: string }[] = [
    { icon: "shield", label: page.mission_icon_1 },
    { icon: "users", label: page.mission_icon_2 },
    { icon: "gradCap", label: page.mission_icon_3 },
    { icon: "sprout", label: page.mission_icon_4 },
    { icon: "dove", label: page.mission_icon_5 },
  ];
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container-wide hero-grid">
          <div className="hero-copy">
            <p className="kicker">{page.hero_kicker}</p>
            <h1>{page.hero_heading}</h1>
            <p
              className="serif"
              style={{
                fontSize: "clamp(1.15rem,1.7vw,1.45rem)",
                color: "var(--color-green-700)",
                fontWeight: 600,
                margin: ".15em 0 .7em",
              }}
            >
              {page.hero_statement}
            </p>
            <p className="lead">{page.hero_lead}</p>
            <div className="hero-actions" style={{ margin: "28px 0 30px" }}>
              <Button href="#roles" large>
                {page.opportunities_button} <Icon name="arrowRight" />
              </Button>
            </div>
            <div className="features">
              {features.map((f) => (
                <div className="feature" key={f.icon}>
                  <span className="ic">
                    <Icon name={f.icon} />
                  </span>
                  <span style={{ whiteSpace: "pre-line" }}>{f.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-media">
            <div className="frame">
              <Photo
                src={page.hero_image}
                alt={page.hero_alt}
                ratio="5/4"
                sizes="(max-width: 1000px) 100vw, 560px"
              />
            </div>
            <div
              className="hero-badge"
              style={{ right: "-14px", bottom: "-22px", left: "auto" }}
            >
              <span className="chip round">
                <Icon name="heart" />
              </span>
              <span>
                <b>{page.badge_heading}</b>
                <span>{page.badge_text}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission strip */}
      <section className="mission-strip">
        <div className="container-wide in">
          <div style={{ maxWidth: "32ch" }}>
            <p className="eyebrow gold" style={{ color: "var(--color-gold)" }}>
              {page.mission_label}
            </p>
            <h3>{page.mission_heading}</h3>
            <p>
              {page.mission_body}
            </p>
          </div>
          <div className="mission-icons" style={{ marginLeft: "auto" }}>
            {missionIcons.map((m) => (
              <div className="mi" key={m.icon}>
                <Icon name={m.icon} />
                {m.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="section" id="roles">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow center">{page.roles_label}</p>
            <h2>{page.roles_heading}</h2>
            <p className="measure-center">
              {page.roles_intro}
            </p>
          </div>
          <div className="grid grid-3">
            {roles.map((r, i) => (
              <article
                className="card card-pad"
                id={roleAnchor(r.title)}
                key={r.title}
              >
                <span className={`chip ${TONES[i % TONES.length]}`.trim()}>
                  <Icon name={r.icon} />
                </span>
                <h3 style={{ fontSize: "1.3rem" }}>{r.title}</h3>
                <p style={{ color: "var(--color-muted)", fontSize: ".98rem" }}>{r.body}</p>
                {r.items.length > 0 && (
                  <ul className="checklist" style={{ fontSize: ".95rem", margin: "18px 0 22px" }}>
                    {r.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                )}
                <a
                  className="textlink"
                  href={r.link}
                  {...(r.link.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {page.roles_link} <Icon name="arrowRight" />
                </a>
              </article>
            ))}

            <article
              className="card card-pad"
              style={{
                background: "var(--color-green-50)",
                borderStyle: "dashed",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <span className="chip blue">
                <Icon name="heart" />
              </span>
              <h3 style={{ fontSize: "1.3rem" }}>{page.other_heading}</h3>
              <p style={{ color: "var(--color-muted)", fontSize: ".98rem" }}>
                {page.other_body}
              </p>
              <Button
                href="/contact"
                variant="outline"
                className="mt-[18px] self-start"
              >
                {page.other_button}
              </Button>
            </article>
          </div>
        </div>
      </section>

      <CtaBand
        title={page.cta_title}
        text={page.cta_text}
        deco="hands"
        sectionClassName="section-sm bg-cream"
      >
        <Button href={applyHref} variant="gold" large>
          {page.cta_apply}
        </Button>
        <Button href="/contact" variant="ghost" large>
          {page.cta_contact}
        </Button>
      </CtaBand>
    </>
  );
}
