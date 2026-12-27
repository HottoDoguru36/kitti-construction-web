export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://kitticonstruction.com'
).replace(/\/+$/, '')

// schema.org logo/image values must be absolute URLs.
export const LOGO_URL = `${SITE_URL}/images/logo.png`
