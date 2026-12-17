export const SECTIONS = ['projects', 'open-source', 'writing', 'about']

export function getSectionFromURL() {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '')
  return SECTIONS.includes(path) ? path : 'projects'
}
