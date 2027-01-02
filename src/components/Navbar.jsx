import { SECTIONS } from '../utils/sections'

export default function Navbar({ activeTab, onTabChange }) {
  return (
    <header className="section pt-12 pb-8">
      <h1 className="font-heading font-bold text-text-primary text-lg mb-1">
        Surbhit Pratik
      </h1>
      <p className="text-text-muted text-sm mb-4 font-body">
        Software Engineer @ Easley Dunn Productions, Inc.
      </p>
      <a
        href="/resume.pdf?v=2"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-text-primary text-xs uppercase tracking-wide font-body underline mb-6"
      >
        actively looking for work ↗
      </a>
      <nav className="flex items-center gap-6">
        {SECTIONS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange(tab)}
            aria-current={activeTab === tab ? 'page' : undefined}
            className={`text-sm font-body whitespace-nowrap transition-colors duration-150 ${
              activeTab === tab
                ? 'text-accent'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            {tab.replace('-', ' ')}
          </button>
        ))}
      </nav>
    </header>
  )
}
