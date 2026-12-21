import { createFileRoute } from "@tanstack/react-router";
import { getCmsStatus } from "@/lib/wordpress/status";

/**
 * /cms-status — a plain page that answers "is the live website connected to
 * WordPress and showing the latest edits?". Not linked from the site; hidden
 * from search engines.
 */
export const Route = createFileRoute("/cms-status")({
  head: () => ({
    meta: [{ title: "CMS status — East Pipes" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  loader: () => getCmsStatus(),
  // Always check live — never show a cached result.
  staleTime: 0,
  gcTime: 0,
  component: CmsStatusPage,
});

function Row({ label, value, ok }: { label: string; value: string; ok?: boolean }) {
  return (
    <tr className="border-t border-gray-200">
      <th className="w-1/3 py-3 pr-4 text-left align-top font-medium text-gray-600">{label}</th>
      <td className="py-3 align-top text-gray-900">
        {ok !== undefined && <span className={ok ? "text-emerald-600" : "text-red-600"}>{ok ? "✔ " : "✖ "}</span>}
        {value}
      </td>
    </tr>
  );
}

function CmsStatusPage() {
  const s = Route.useLoaderData();
  const img = s.plugin?.images;
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 font-sans">
      <h1 className="text-2xl font-semibold text-gray-900">Website ↔ WordPress connection</h1>
      <p className="mt-2 text-sm text-gray-600">
        Checked {new Date(s.checkedAt).toLocaleString()} — refresh this page to check again.
      </p>
      <table className="mt-8 w-full text-sm">
        <tbody>
          <Row label="Website build" value={`${s.build.time} · commit ${s.build.commit}`} />
          <Row label="WordPress address" value={s.wordpressUrl} />
          <Row
            label="WordPress reachable"
            ok={s.reachable}
            value={s.reachable ? `yes (${s.responseMs} ms)` : "no — the website is showing its built-in content"}
          />
          {s.plugin && (
            <>
              <Row label="Editor plugin version" value={s.plugin.rev} />
              <Row label="ACF plugin active" ok={s.plugin.acf_active} value={s.plugin.acf_active ? "yes" : "no — activate Advanced Custom Fields"} />
              <Row
                label="Pages with an editing box"
                ok={s.plugin.missing_pages.length === 0}
                value={`${s.plugin.schema_pages}${s.plugin.missing_pages.length ? ` (missing: ${s.plugin.missing_pages.join(", ")})` : ""}`}
              />
              {img && (
                <Row
                  label="Images imported into WordPress"
                  ok={img.pending === 0 && img.failed === 0}
                  value={`${img.imported} of ${img.total}${img.pending ? ` · ${img.pending} still importing` : ""}${img.failed ? ` · ${img.failed} failed` : ""}`}
                />
              )}
            </>
          )}
        </tbody>
      </table>

      <h2 className="mt-12 text-lg font-semibold text-gray-900">Live values from WordPress</h2>
      <p className="mt-1 text-sm text-gray-600">
        Change one of these in WordPress, press Update, then refresh this page — the new text appears here
        immediately, and on the website within about a minute.
      </p>
      <table className="mt-4 w-full text-sm">
        <tbody>
          {s.samples.map((x) => (
            <Row key={x.label} label={x.label} value={x.value || "(empty — the website shows its built-in text)"} />
          ))}
        </tbody>
      </table>
    </main>
  );
}
