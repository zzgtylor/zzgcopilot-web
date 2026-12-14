import { getSanitySitemapEntries } from '@/lib/sanity-content'

function escapeXml(value: string) {
  return value.replace(/[<>&'\"]/g, (char) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[char] || char))
}

export async function GET() {
  const base = 'https://zzgcopilot.com'
  const entries = await getSanitySitemapEntries()
  const paths = new Map<string, string>(['/', '/tutorials', '/tutorials/excel', '/tutorials/powerpoint-software-complete-guide', '/tutorials/word-software-complete-guide'].map(path => [path, '']))
  for (const entry of entries) paths.set(entry.path, entry.updatedAt.slice(0, 10))
  const urls = Array.from(paths, ([path, lastmod]) => ({ loc: base + path, lastmod, priority: path === '/' ? '1.0' : path.startsWith('/tutorials') ? '0.8' : '0.6' }))
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${escapeXml(url.loc)}</loc>${url.lastmod ? `<lastmod>${escapeXml(url.lastmod)}</lastmod>` : ''}<changefreq>weekly</changefreq><priority>${url.priority}</priority></url>`).join('\n')}\n</urlset>`
  return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=300' } })
}
