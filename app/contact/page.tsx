import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Icon } from "@/components/icon";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { getSettings } from "@/lib/content/db";
import { getPage } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Anne's Haven to sign up for a program, volunteer, or share an idea. Call 773-512-8115 or use our contact form.",
};

export default async function ContactPage() {
  const [s, page] = await Promise.all([
    getSettings(),
    getPage("contact"),
  ]);
  const phoneHref = `tel:${s.phone.replace(/[^\d]/g, "")}`;
  const cellHref = `tel:${s.cell.replace(/[^\d]/g, "")}`;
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

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Info */}
            <div>
              <div className="info-card">
                <p className="eyebrow">{page.reach_label}</p>
                <h2 style={{ fontSize: "1.7rem" }}>
                  {page.parking}
                </h2>
                <div className="info-row">
                  <span className="chip">
                    <Icon name="phone" />
                  </span>
                  <div>
                    <b>{page.call_label}</b>
                    <span>
                      {page.office_label} <a href={phoneHref}>{s.phone}</a>
                      &nbsp;·&nbsp; {page.cell_label} <a href={cellHref}>{s.cell}</a>
                    </span>
                  </div>
                </div>
                <div className="info-row">
                  <span className="chip gold">
                    <Icon name="mail" />
                  </span>
                  <div>
                    <b>{page.email_label}</b>
                    <a href={`mailto:${s.email}`}>{s.email}</a>
                  </div>
                </div>
                <div className="info-row">
                  <span className="chip blue">
                    <Icon name="mapPin" />
                  </span>
                  <div>
                    <b>{page.visit_label}</b>
                    <span>
                      {s.address_street}, {s.address_city}
                    </span>
                  </div>
                </div>
                <div className="map">
                  <ImagePlaceholder
                    caption={page.map_caption}
                    icon="mapPin"
                  />
                </div>
              </div>
            </div>

            {/* Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
