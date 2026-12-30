import Link from "next/link";
import { PAGE_CONFIGS } from "@/lib/content/pages";
import { PageHead } from "@/components/admin/page-head";
import { Icon } from "@/components/icon";

export default function PagesIndex() {
  return (
    <>
      <PageHead
        icon="book"
        kicker="Page text"
        title="Page Text"
        subtitle="Choose a page to edit its text and photos. Use the separate lists for individual programs, people and videos."
      />
      <div className="admin-quick">
        {Object.values(PAGE_CONFIGS).map((c) => (
          <Link className="admin-quick-card" key={c.slug} href={`/admin/pages/${c.slug}`}>
            <span className="chip">
              <Icon name="book" />
            </span>
            <h3>{c.title}</h3>
            <p>{c.slug === "shared" ? "Logo, menu labels and footer." : "Edit " + c.title + " content."}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
