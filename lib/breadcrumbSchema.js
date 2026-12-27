import { SITE_URL } from './siteUrl'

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
