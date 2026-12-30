import { getPage } from "@/lib/content/pages";
import type { Metadata } from "next";

// Event Space is temporarily unpublished. The editable copy for this page
// (page_content slug "use-the-space") is intentionally left untouched in the
// CMS so it can be restored later — this route just shows a placeholder.
export const metadata: Metadata = {
  title: "Event Space",
  description: "Anne's Haven Event Space — coming soon.",
  robots: { index: false, follow: true },
};

export default async function UseTheSpacePage() {
  const page = await getPage("use-the-space");
  return (
    <section className="section">
      <div className="container" style={{ textAlign: "center", maxWidth: 720 }}>
        <p className="kicker">{page.notice_label}</p>
        <h1>{page.notice_title}</h1>
        <p className="lead" style={{ marginInline: "auto" }}>
          {page.notice_body}
        </p>
      </div>
    </section>
  );
}
