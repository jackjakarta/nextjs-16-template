import { type NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const SECURITY_HEADERS = [
  // No includeSubDomains/preload: those commit every subdomain of the domain to HTTPS.
  // Add them (or move HSTS to the Traefik edge) only once you deliberately own the whole domain.
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  // Extend this policy rather than sending a second CSP header (e.g. from middleware):
  // browsers enforce every CSP header they receive.
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=()',
  },
];

const nextConfig: NextConfig = {
  output: 'standalone',
  typescript: {
    ignoreBuildErrors: true,
  },
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }];
  },
  allowedDevOrigins: ['your.origin.dev'],
  experimental: { agentUpgrade: false },
  agentRules: false,
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
