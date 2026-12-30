import Link from "next/link";
import { Button } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { HeroCarousel, type HeroSlide } from "@/components/hero-carousel";
import { Icon, type IconName } from "@/components/icon";
import { Photo } from "@/components/photo";
import { getTestimonials } from "@/lib/content/db";
import { getPage } from "@/lib/content/pages";

const testimonials = [
  {
    quote:
      "Beautiful, welcoming place. We hosted a community meeting there, but it's a space for all sorts of events. Portage Park's hidden gem.",
    cite: "— Terrie",
  },
  {
    quote:
      "Such a peaceful, welcoming space — you feel like you're at home. Great for being with friends and family, and it's affordable too.",
    cite: "— Delilah",
  },
  {
    quote:
      "The potential for peace is always there in our communities. We just have to learn to recognize it — and make a little room for it.",
    cite: "— Anne's Haven",
  },
];

const cardMuted = {
  color: "var(--color-muted)",
  margin: "0 0 12px",
  fontSize: ".96rem",
} as const;

export default async function HomePage() {
  const [page, dbTestimonials] = await Promise.all([
    getPage("home"),
    getTestimonials(),
  ]);
  const heroSlides: HeroSlide[] = [1, 2, 3, 4, 5].map((i) => ({
    src: page[`slide_${i}_image`],
    alt: page[`slide_${i}_alt`],
  }));
  const quotes = dbTestimonials.length
    ? dbTestimonials.map((t) => ({ quote: t.quote, cite: t.author ?? "" }))
    : testimonials;
  const features: { icon: IconName; tone: string; label: string }[] = [
    { icon: "users", tone: "", label: page.feature_users },
    { icon: "sprout", tone: "gold", label: page.feature_sprout },
    { icon: "palette", tone: "blue", label: page.feature_palette },
    { icon: "storefront", tone: "cyan", label: page.feature_storefront },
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
            <p className="lead">{page.hero_lead}</p>
            <p className="hero-tagline">{page.history_tagline}</p>
            <div className="features">
              {features.map((f) => (
                <div className="feature" key={f.icon}>
                  <span className={`ic ${f.tone}`.trim()}>
                    <Icon name={f.icon} />
                  </span>
                  <span style={{ whiteSpace: "pre-line" }}>{f.label}</span>
                </div>
              ))}
            </div>
            <div className="hero-actions">
              <Button href="/programs" large>
                {page.programs_button} <Icon name="arrowRight" />
              </Button>
              <Button href="/get-involved" variant="outline" large>
                {page.volunteer_button}
              </Button>
            </div>
          </div>

          <div className="hero-media">
            <div className="snap taped">
              <div className="hero-photo">
                <HeroCarousel slides={heroSlides} />
              </div>
            </div>
            <div
              className="hero-badge"
              style={{ right: "-14px", bottom: "-26px" }}
            >
              <span className="chip gold round">
                <Icon name="star" />
              </span>
              <span>
                <b>{page.badge_title}</b>
                <span>{page.badge_note}</span>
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
            <p>{page.mission_body}</p>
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

      {/* Explore cards */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow center">{page.explore_label}</p>
            <h2>{page.explore_heading}</h2>
            <p className="measure-center">
              {page.explore_intro}
            </p>
          </div>
          <div className="grid grid-4">
            <Link className="card" href="/use-the-space">
              <div className="snap-card">
                <Photo
                  src={page.space_image}
                  alt={page.space_alt}
                  ratio="4/3"
                  sizes="(max-width: 620px) 100vw, 300px"
                />
              </div>
              <div className="card-pad">
                <h3 style={{ fontSize: "1.25rem" }}>{page.space_title}</h3>
                <p style={cardMuted}>
                  {page.space_body}
                </p>
                <span className="textlink">
                  {page.space_link} <Icon name="arrowRight" />
                </span>
              </div>
            </Link>

            <Link className="card" href="/programs">
              <div className="snap-card">
                <Photo
                  src={page.hub_image}
                  alt={page.hub_alt}
                  ratio="4/3"
                  sizes="(max-width: 620px) 100vw, 300px"
                />
              </div>
              <div className="card-pad">
                <h3 style={{ fontSize: "1.25rem" }}>{page.hub_title}</h3>
                <p style={cardMuted}>
                  {page.hub_body}
                </p>
                <span className="textlink">
                  {page.hub_link} <Icon name="arrowRight" />
                </span>
              </div>
            </Link>

            <Link className="card" href="/use-the-space#amenities">
              <div className="snap-card">
                <Photo
                  src={page.amenities_image}
                  alt={page.amenities_alt}
                  ratio="4/3"
                  sizes="(max-width: 620px) 100vw, 300px"
                />
              </div>
              <div className="card-pad">
                <h3 style={{ fontSize: "1.25rem" }}>{page.amenities_title}</h3>
                <p style={cardMuted}>
                  {page.amenities_body}
                </p>
                <span className="textlink">
                  {page.amenities_link} <Icon name="arrowRight" />
                </span>
              </div>
            </Link>

            <article className="card">
              <Link href="/videos" aria-label={page.friends_title}>
                <div className="snap-card">
                  <Photo
                    src={page.friends_image}
                    alt={page.friends_alt}
                    ratio="4/3"
                    sizes="(max-width: 620px) 100vw, 300px"
                  />
                </div>
              </Link>
              <div className="card-pad">
                <h3 style={{ fontSize: "1.25rem" }}>
                  <Link href="/videos">{page.friends_title}</Link>
                </h3>
                <p style={cardMuted}>
                  {page.friends_body}
                </p>
                <Link className="textlink" href="/contact">
                  {page.friends_link} <Icon name="arrowRight" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <div className="container">
        <hr className="divider-dots" />
      </div>

      {/* Split: more than a space */}
      <section className="section bg-sage">
        <div className="container">
          <div className="split media-left">
            <div className="media">
              <div className="snap tilt-l">
                <Photo
                  src={page.story_image}
                  alt={page.story_alt}
                  ratio="5/4"
                  position="center 40%"
                  sizes="(max-width: 1000px) 100vw, 560px"
                />
                <p className="cap">{page.story_caption}</p>
              </div>
            </div>
            <div>
              <p className="eyebrow">{page.story_label}</p>
              <h2>{page.story_title}</h2>
              <p>
                {page.story_intro}
              </p>
              <p>
                {page.story_body}
              </p>
              <div
                style={{
                  display: "flex",
                  gap: 14,
                  flexWrap: "wrap",
                  marginTop: 24,
                }}
              >
                <Button href="/about">
                  {page.story_button} <Icon name="arrowRight" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow center gold">{page.quotes_label}</p>
            <h2>{page.quotes_title}</h2>
          </div>
          <div className="marquee testimonial-marquee">
            <div className="marquee-track">
              {[...quotes, ...quotes].map((t, i) => (
                <figure
                  className="tcard"
                  key={i}
                  aria-hidden={i >= quotes.length}
                >
                  <div className="mark">&ldquo;</div>
                  <p>{t.quote}</p>
                  {t.cite && <cite>{t.cite}</cite>}
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBand
        note={page.cta_note}
        title={page.cta_title}
        text={page.cta_text}
        deco="dove"
      >
        <Button href="/support" variant="gold" large>
          <Icon name="heart" /> {page.cta_donate}
        </Button>
        <Button href="/contact" variant="ghost" large>
          {page.cta_contact}
        </Button>
      </CtaBand>
    </>
  );
}
