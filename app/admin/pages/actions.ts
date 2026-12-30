"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/guard";
import { createClient } from "@/utils/supabase/server";
import { PAGE_CONFIGS, validPhoto, type PageSlug } from "@/lib/content/pages";

export async function savePage(_prev: unknown, formData: FormData) {
  await requireAdmin();
  const slug = String(formData.get("slug") ?? "") as PageSlug;
  const config = PAGE_CONFIGS[slug];
  if (!Object.hasOwn(PAGE_CONFIGS, slug)) return { ok: false, message: "Unknown page." };

  const supabase = await createClient();
  // Preserve retired fields and fields not present in an older open form.
  const { data: current, error: readError } = await supabase
    .from("page_content").select("data").eq("slug", slug).maybeSingle();
  if (readError) return { ok: false, message: "Could not load the current page. Please try again." };
  const data = { ...current?.data };
  for (const f of config.fields) {
    const raw = formData.get(f.name);
    if (typeof raw !== "string") continue;
    const value = raw.trim().replaceAll("\r\n", "\n");
    if (f.image && !validPhoto(value, config.defaults[f.name])) {
      return { ok: false, message: "Choose a photo using the upload button." };
    }
    if (f.name === "apply_url" && value && (!URL.canParse(value) || new URL(value).protocol !== "https:")) {
      return { ok: false, message: "Please enter an https:// link for Apply Now." };
    }
    data[f.name] = value;
  }

  const { error } = await supabase
    .from("page_content")
    .upsert(
      { slug, data, updated_at: new Date().toISOString() },
      { onConflict: "slug" },
    );
  if (error) return { ok: false, message: error.message };

  revalidatePath(`/admin/pages/${slug}`);
  if (slug === "shared") revalidatePath("/", "layout");
  else revalidatePath(slug === "home" ? "/" : `/${slug}`);
  return { ok: true, message: "Saved! Your changes are live." };
}
