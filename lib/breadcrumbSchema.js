import { LOGO_URL, SITE_URL } from './siteUrl'

// Builds a schema.org BreadcrumbList from an ordered list of { name, pathname } items.
export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.pathname.startsWith('/') ? item.pathname : `/${item.pathname}`}`,
    })),
  }
}

export function buildPageSchema(type, name, pathname) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name,
    url: SITE_URL + pathname,
    inLanguage: 'th',
    publisher: { '@type': 'Organization', name: 'Kitti Construction', logo: LOGO_URL },
  }
}
