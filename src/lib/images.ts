export function imageUrl(source: string, width = 1200) {
  if (/^https?:\/\//.test(source)) return source
  return `https://images.unsplash.com/${source}?auto=format&fit=crop&w=${width}&q=78`
}

export function imageSrcSet(source: string) {
  if (!source.includes('/1280px-')) return undefined
  return `${source.replace('/1280px-', '/500px-')} 500w, ${source} 1280w`
}
