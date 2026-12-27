import { getPortfolioList } from '../lib/portfoliosData'
import { SITE_URL } from '../lib/siteUrl'

function escapeXml(value) {
  const s = String(value)
  const amp = String.fromCharCode(38)
  return s
    .replace(/&/g, `${amp}amp;`)
    .replace(/</g, `${amp}lt;`)
    .replace(/>/g, `${amp}gt;`)
    .replace(/"/g, `${amp}quot;`)
    .replace(/'/g, `${amp}apos;`)
}

export async function getServerSideProps({ res }) {
  const staticRoutes = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/about', changefreq: 'weekly', priority: '0.7' },
    { path: '/services', changefreq: 'weekly', priority: '0.7' },
    { path: '/projects', changefreq: 'weekly', priority: '0.7' },
    { path: '/portfolios', changefreq: 'weekly', priority: '0.7' },
    { path: '/contact', changefreq: 'weekly', priority: '0.8' },
  ]

  const projects = getPortfolioList()

  const urlItems = [
    ...staticRoutes.map((r) => {
      const loc = `${SITE_URL}${r.path}`
      return { loc, changefreq: r.changefreq, priority: r.priority }
    }),
    ...projects.map((p) => {
      const loc = `${SITE_URL}/portfolios/${encodeURIComponent(p.name)}`
      return { loc, changefreq: 'weekly', priority: '0.6' }
    }),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlItems
  .map((u) => {
    return `<url><loc>${escapeXml(u.loc)}</loc><changefreq>${escapeXml(
      u.changefreq
    )}</changefreq><priority>${escapeXml(u.priority)}</priority></url>`
  })
  .join('\n')}
</urlset>`

  res.setHeader('Content-Type', 'application/xml; charset=utf-8')
  res.write(xml)
  res.end()

  return { props: {} }
}

export default function Sitemap() {
  // Render nothing; response is written in getServerSideProps.
  return null
}
