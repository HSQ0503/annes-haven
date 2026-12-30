"use client";

import { useActionState, useState } from "react";
import { Field } from "@/components/admin/field";
import { ImageUpload } from "@/components/admin/image-upload";
import { SubmitButton } from "@/components/admin/submit-button";
import { SaveBar } from "@/components/admin/save-bar";
import { SaveToast } from "@/components/admin/save-toast";
import { PageHead } from "@/components/admin/page-head";
import { savePage } from "./actions";
import type { PageConfig, PageField } from "@/lib/content/pages";

export function PageForm({
  config,
  initial,
}: {
  config: PageConfig;
  initial: Record<string, string>;
}) {
  const [state, action] = useActionState(savePage, null);
  const [uploads, setUploads] = useState(0);
  const groups = new Map<string, PageField[]>();
  for (const field of config.fields) {
    const group = field.group ?? (field.name.startsWith("payoff_") ? "Framework cards" :
      field.name.startsWith("cta_") ? "Bottom call to action" : "Page text");
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group)!.push(field);
  }

  return (
    <form action={action} onSubmit={e => { if (uploads) e.preventDefault(); }}>
      <input type="hidden" name="slug" value={config.slug} />
      <PageHead
        icon="book"
        kicker="Page text"
        title={config.title}
        subtitle="Open a section to edit it. Save changes publishes all sections together. Blank fields return to the original wording unless marked optional."
        action={
          <a
            className="btn btn-outline"
            href={["home", "shared"].includes(config.slug) ? "/" : "/" + config.slug}
            target="_blank"
            rel="noopener noreferrer"
          >
            View page
          </a>
        }
      />

      {Array.from(groups, ([name, fields], index) => (
        <details key={name} className="admin-section page-editor-group" open={index === 0}>
          <summary>{name}</summary>
          {fields.map(f => f.image ? (
            <ImageUpload key={f.name} name={f.name} label={f.label}
              folder={"pages/" + config.slug} defaultUrl={initial[f.name]}
              onBusy={busy => setUploads(count => count + (busy ? 1 : -1))} />
          ) : (
            <Field
              key={f.name}
              label={f.label + (f.allowBlank ? " (optional)" : "")}
              name={f.name}
              defaultValue={initial[f.name] ?? ""}
              textarea={f.textarea}
              hint={f.hint ?? (f.name.endsWith("_url") ? "Paste the full https:// link." : undefined)}
            />
          ))}
        </details>
      ))}

      <SaveBar resetSignal={state?.ok ? state : undefined}>
        {uploads ? <button className="btn" disabled>Uploading…</button> : <SubmitButton />}
      </SaveBar>
      <SaveToast state={state} />
    </form>
  );
}
