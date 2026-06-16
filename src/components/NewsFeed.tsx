export default function NewsFeed({ news }: { news: { title: string; source: string; url: string; publishedAt: string }[] }) {
  return (
    <div className="pt-4">
      <h3 className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-3">
        Latest News
      </h3>
      <div className="space-y-3">
        {news.map((item, i) => (
          <a
            key={i}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-300 group-hover:text-white transition-colors leading-snug">
                  {item.title}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-emerald-400">{item.source}</span>
                  <span className="text-xs text-slate-600">·</span>
                  <span className="text-xs text-slate-500">{item.publishedAt}</span>
                </div>
              </div>
              <span className="text-slate-600 text-sm group-hover:text-slate-400 transition-colors flex-shrink-0">→</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
