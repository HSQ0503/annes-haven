import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { HeroCarousel, type HeroSlide } from "@/components/hero-carousel";
import { Icon } from "@/components/icon";
import { getPage } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "Anne's Haven's Health Hub",
  description:
    "Anne's Haven's Health Hub is located down the road at 6417 West Irving Park Rd. — private soundproof rooms, storage, and rental space for women in the holistic and healing arts, plus networking and bartering events.",
};

export default async function ProgramsPage() {
  const page = await getPage("programs");
  const aboutSlides: HeroSlide[] = [
    { src: page.slide_1, alt: page.slide_1_alt },
    { src: page.slide_2, alt: page.slide_2_alt },
    { src: page.slide_3, alt: page.slide_3_alt },
    { src: page.slide_4, alt: page.slide_4_alt, position: "center 42%" },
    { src: page.slide_5, alt: page.slide_5_alt, position: "center 60%" },
  ];
  return (
    <>
      <section className="page-hero bg-sage">
        <div className="container">
          <p className="crumbs">
            <Link href="/">{page.home_label}</Link> &nbsp;/&nbsp; {page.hero_heading}
          </p>
          <h1>{page.hero_heading}</h1>
          <p className="lead">{page.hero_lead}</p>
          <div
            style={{
              display: "flex",
              gap: 14,
              flexWrap: "wrap",
              justifyContent: "center",
              marginTop: 24,
            }}
          >
            <Button href="/peace-education">
              {page.peace_button} <Icon name="arrowRight" />
            </Button>
            <Button href="/workshops" variant="outline">
              {page.workshops_button}
            </Button>
          </div>
        </div>
      </section>

      {/* Intro split */}
      <section className="section">
        <div className="container">
          <div className="split media-left">
            <div className="media">
              <div className="frame bordered">
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "4/3",
                    borderRadius: 10,
                    overflow: "hidden",
                  }}
                >
                  <HeroCarousel slides={aboutSlides} fit="contain" />
                </div>
              </div>
            </div>
            <div>
              <p className="eyebrow">{page.about_label}</p>
              <h2>{page.about_heading}</h2>
              <p>{page.about_body_1}</p>
              <p>{page.about_body_2}</p>
              <p>{page.about_body_3}</p>
              <p>{page.about_body_4}</p>
              <p>{page.about_body_5}</p>
              <Button href="/contact" className="mt-[14px]">
                {page.contact_button} <Icon name="arrowRight" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title={page.cta_title}
        text={page.cta_text}
        deco="calendar"
      >
        <Button href="/contact" variant="gold" large>
          {page.cta_contact}
        </Button>
        <Button href="/use-the-space" variant="ghost" large>
          {page.cta_space}
        </Button>
      </CtaBand>
    </>
  );
}
