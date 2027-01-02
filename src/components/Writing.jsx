import { writing, publications } from '../data/writing'

const linkClass = 'text-text-primary text-sm font-body underline hover:text-accent transition-colors'
const labelClass = 'text-text-muted text-xs uppercase tracking-wide font-body mb-3'

export default function Writing() {
  return (
    <section className="section pb-24 space-y-10">
      <div>
        <p className={labelClass}>Medium</p>
        <div className="space-y-4">
          {writing.map((entry) => (
            <div key={entry.id} className="flex items-baseline justify-between gap-3 flex-wrap">
              <a href={entry.link} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {entry.title}
              </a>
              {entry.code && (
                <a
                  href={entry.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted text-xs font-body underline hover:text-accent transition-colors shrink-0"
                >
                  code
                </a>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className={labelClass}>Publications</p>
        <div className="space-y-4">
          {publications.map((paper) => (
            <div key={paper.id}>
              <a href={paper.link} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {paper.title}
              </a>
              <p className="text-text-muted text-xs font-body mt-1">{paper.venue}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
