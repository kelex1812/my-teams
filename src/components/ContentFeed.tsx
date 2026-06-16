import type { ContentItem } from "@/data/teams";

export default function ContentFeed({
  items,
}: {
  items: ContentItem[];
}) {
  if (!items || items.length === 0) {
    return (
      <div>
        <h3 className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-3">
          Match Coverage
        </h3>
        <p className="text-sm text-slate-500 italic">
          No match coverage available yet.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-3">
        Match Coverage
      </h3>
      <ul className="space-y-3" role="list">
        {items.map((item) => (
          <li key={item.id}>
            <div className="block group rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900">
              <div className="flex items-start gap-3">
                {/* Type badge */}
                <div className="flex-shrink-0 mt-0.5">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${
                      item.type === "preview"
                        ? "bg-cyan-500/10 text-cyan-400"
                        : "bg-amber-500/10 text-amber-400"
                    }`}
                    aria-label={`${item.type === "preview" ? "Match preview" : "Match recap"}`}
                  >
                    {item.type === "preview" ? "PREVIEW" : "RECAP"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-300 leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
                    {item.body}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-xs text-slate-500">
                      {new Date(item.publishedAt).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        }
                      )}
                    </span>
                    {item.score && (
                      <>
                        <span className="text-xs text-slate-600" aria-hidden="true">·</span>
                        <span className="text-xs font-semibold text-slate-400">
                          {item.score.home} - {item.score.away}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
