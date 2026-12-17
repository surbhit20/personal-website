import { openSource } from '../data/openSource'

export default function OpenSource() {
  return (
    <section className="section pb-24">
      <div className="space-y-6">
        {openSource.map((entry) => (
          <div key={entry.id} className="flex items-baseline justify-between gap-3">
            <div className="flex flex-col gap-1">
              <a
                href={entry.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-primary text-sm font-body underline hover:text-accent transition-colors"
              >
                {entry.title}
              </a>
              <span className="text-text-muted text-xs font-body">{entry.repo}</span>
            </div>
            {entry.originalPr && (
              <a
                href={entry.originalPr}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted text-xs font-body underline hover:text-accent transition-colors shrink-0"
              >
                original pr
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
