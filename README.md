# X Video Downloader

This project is a self-hosted Next.js site for parsing public X/Twitter post URLs and surfacing direct MP4 video options.

## Production stack

- Cloudflare Free for DNS, SSL proxying, CDN, and bot filtering
- 1 GB VPS on DigitalOcean or Hetzner
- Docker + Docker Compose
- Caddy as the public reverse proxy

## Quick start

1. Copy `.env.example` to `.env`
2. Fill in:
   - `SITE_HOST`
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_SUPPORT_EMAIL`
   - `NEXT_PUBLIC_DMCA_EMAIL`
   - `INDEXNOW_KEY`
   - `INDEXNOW_ADMIN_TOKEN`
   - `GOOGLE_SITE_VERIFICATION`
   - `BING_SITE_VERIFICATION`
   - `ADS_TXT_CONTENT`
3. Run:

```bash
docker compose build
docker compose up -d
```

## Cloudflare setup

1. Point your domain DNS to the VPS IP
2. Put the site behind Cloudflare
3. Keep proxy mode enabled for the main hostname
4. Use Full or Full (strict) SSL mode

## Search engine setup

### Google Search Console

1. Add the production domain as a property
2. Use the HTML meta tag method
3. Put the token into `GOOGLE_SITE_VERIFICATION`
4. Submit `https://your-domain.com/sitemap.xml`

### Bing Webmaster Tools

1. Add the production domain
2. Use the meta tag verification method
3. Put the token into `BING_SITE_VERIFICATION`
4. Submit `https://your-domain.com/sitemap.xml`

### IndexNow

1. Generate an IndexNow key
2. Put it into `INDEXNOW_KEY`
3. Optionally protect the submit endpoint with `INDEXNOW_ADMIN_TOKEN`
4. Submit updated URLs by POSTing to `/api/indexnow`

Example:

```bash
curl -X POST https://your-domain.com/api/indexnow \
  -H "Authorization: Bearer your-admin-token" \
  -H "Content-Type: application/json" \
  -d "{\"urls\":[\"https://your-domain.com/en/blog/how-to-download-x-videos-from-public-posts\"]}"
```

## AdSense prep

1. Replace `ADS_TXT_CONTENT` with your real publisher line
2. Keep privacy, terms, DMCA, and contact pages live
3. Use real support and DMCA email addresses
4. Publish English content before applying

## Recommended first submission list

- Homepage
- Parse page
- Guide page
- FAQ page
- Top 5 English blog posts

## Verification

```bash
npm run typecheck
npm run build
```
