import { HeaderNav } from "@/components/header-nav";
import { getSettings } from "@/lib/content/db";
import { getPage } from "@/lib/content/pages";

export async function Header() {
  const [s, copy] = await Promise.all([getSettings(), getPage("shared")]);
  return <HeaderNav copy={copy} donateUrl={s.donate_url} />;
}
