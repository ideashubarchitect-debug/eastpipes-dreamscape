import { ExternalLink } from "lucide-react";
import type { WpBlock } from "@/lib/wordpress/pages";

/**
 * Renders the safe block model produced from WordPress page HTML
 * (see src/lib/wordpress/pages.ts). No raw HTML is injected.
 */
export function CmsContent({ blocks }: { blocks: WpBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  );
}

function Block({ block }: { block: WpBlock }) {
  switch (block.type) {
    case "heading":
      return block.level === 2 ? (
        <h2 className="mt-4 text-2xl font-semibold text-foreground md:text-3xl">{block.text}</h2>
      ) : (
        <h3 className="mt-2 text-xl font-semibold text-foreground">{block.text}</h3>
      );

    case "p":
      return <p className="text-lg leading-relaxed text-muted-foreground">{block.text}</p>;

    case "list":
      return block.ordered ? (
        <ol className="list-decimal space-y-2 ps-6 text-lg leading-relaxed text-muted-foreground">
          {block.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ol>
      ) : (
        <ul className="list-disc space-y-2 ps-6 text-lg leading-relaxed text-muted-foreground">
          {block.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      );

    case "quote":
      return (
        <blockquote className="border-s-4 border-brand ps-5 text-xl font-medium italic text-foreground">
          {block.text}
        </blockquote>
      );

    case "link":
      return (
        <a
          href={block.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-medium text-brand hover:underline"
        >
          {block.text} <ExternalLink className="h-4 w-4" />
        </a>
      );

    case "image": {
      const img = (
        <img
          src={block.src}
          alt={block.alt}
          loading="lazy"
          className="w-full rounded-2xl border border-border"
        />
      );
      return block.href ? (
        <a href={block.href} target="_blank" rel="noopener noreferrer">
          {img}
        </a>
      ) : (
        img
      );
    }

    case "table":
      return (
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[480px] text-start text-sm">
            {block.head.length > 0 && (
              <thead className="bg-secondary">
                <tr>
                  {block.head.map((h, i) => (
                    <th
                      key={i}
                      scope="col"
                      className="px-4 py-3 text-start font-semibold text-foreground"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-border">
                  {row.map((cell, c) => (
                    <td key={c} className="px-4 py-3 text-muted-foreground">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}
