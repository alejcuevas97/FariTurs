const imageWidths = [250, 500, 960, 1280, 1920]

export function imageUrl(source: string, width = 1200) {
  if (/^https?:\/\//.test(source)) return wikimediaImageUrl(source, getImageWidth(width)) ?? source
  return `https://images.unsplash.com/${source}?auto=format&fit=crop&w=${width}&q=78`
}

export function imageSrcSet(source: string) {
  const candidates = imageWidths
    .map((width) => {
      const url = wikimediaImageUrl(source, width)
      return url ? `${url} ${width}w` : null
    })
    .filter((candidate) => candidate !== null)

  return candidates.length === imageWidths.length ? candidates.join(', ') : undefined
}

function getImageWidth(requestedWidth: number) {
  return imageWidths.find((width) => width >= requestedWidth) ?? imageWidths[imageWidths.length - 1]
}

function wikimediaImageUrl(source: string, width: number) {
  const url = new URL(source)
  if (!['thumb.wikimedia.org', 'upload.wikimedia.org'].includes(url.hostname)) return null

  const commonsPath = '/wikipedia/commons/'
  const commonsIndex = url.pathname.indexOf(commonsPath)
  if (commonsIndex < 0) return null

  const parts = url.pathname.slice(commonsIndex + commonsPath.length).split('/')
  const hasThumbnail = parts[0] === 'thumb'
  if (hasThumbnail) parts.shift()

  const fileName = parts.pop()
  const originalFileName = hasThumbnail ? fileName?.replace(/^\d+px-/, '') : fileName
  if (!originalFileName || parts.length < 2) return null
  if (!hasThumbnail) parts.push(originalFileName)

  url.hostname = 'thumb.wikimedia.org'
  url.pathname = `${commonsPath}thumb/${parts.join('/')}/${width}px-${originalFileName}`
  url.search = ''
  return url.toString()
}
