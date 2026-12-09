# Deployment

Nothing is deployed automatically. CI (`.github/workflows/ci.yml`) lints, type checks,
tests, builds, audits, builds the container image, smoke tests it and scans it with
Trivy, but it does not push images or deploy anywhere. Every deployment below is a
deliberate, manual action.

| Target                                                           | Use when                                          |
| ---------------------------------------------------------------- | ------------------------------------------------- |
| [Vercel](#1-vercel)                                              | Simplest path; no container or server to maintain |
| [Docker / Compose](#2-docker-and-compose)                        | Local verification, or any container host         |
| [Linux server + Nginx](#3-self-hosted-linux-server-behind-nginx) | Full control, own domain, Let's Encrypt TLS       |

## Configuration common to all targets

| Variable                   | Notes                                                                                                                                                                  |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`     | Canonical origin, e.g. `https://example.com` (no path). Required for correct canonical URLs, sitemap, robots and Open Graph URLs. Defaults to `http://localhost:3000`. |
| `NEXT_PUBLIC_GITHUB_URL`   | Optional. Unset hides every GitHub link.                                                                                                                               |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional. Unset hides every LinkedIn link.                                                                                                                             |

These are `NEXT_PUBLIC_*` values and are inlined into the bundle at build time. Changing
one means rebuilding (and redeploying) the site; setting them on a running container has
no effect. They are public by design: do not put secrets in them.

Replace `example.com` throughout this document with the production domain. The domain
has not been supplied yet.

## 1. Vercel

No Docker is needed. `output: "standalone"` in `next.config.mjs` is harmless on Vercel,
which uses its own build output.

1. Import the repository in Vercel. The framework preset is detected as Next.js.
2. Build settings: leave defaults. pnpm is selected from the `packageManager` field and
   installs with the lockfile. Set the Node.js version to 24 in project settings
   (matches `.nvmrc`; `engines` allows `>=20.9.0`).
3. Add environment variables for the Production environment (and Preview if wanted):
   `NEXT_PUBLIC_SITE_URL`, and optionally `NEXT_PUBLIC_GITHUB_URL` and
   `NEXT_PUBLIC_LINKEDIN_URL`. Redeploy after changing them.
4. Attach the production domain; Vercel provisions TLS and sends HSTS on its managed
   domains. Add a CSP through `headers()` or Vercel configuration if desired (see
   [Content Security Policy](#content-security-policy)).
5. Preview deployments get their own URL; set `NEXT_PUBLIC_SITE_URL` for the Preview
   environment accordingly or accept `localhost` canonical URLs there (the site is not
   meant to be indexed from previews).

Verify: `curl -fsS https://example.com/api/health` returns `{"status":"ok",...}`, and
`/sitemap.xml` lists the production origin.

## 2. Docker and Compose

The `Dockerfile` is multi-stage on `node:24-alpine`:

| Stage     | Purpose                                                                                                                                                                                                    |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `deps`    | `corepack enable`, `pnpm install --frozen-lockfile` with a BuildKit cache mount                                                                                                                            |
| `build`   | Receives `NEXT_PUBLIC_*` build args, runs `pnpm build` (standalone output)                                                                                                                                 |
| `runtime` | Removes npm, npx, corepack and yarn; creates uid/gid 1001 `nextjs`; copies `.next/standalone` and `.next/static`; `HEALTHCHECK` on `/api/health`; `CMD ["node", "server.js"]` on port 3000, host `0.0.0.0` |

### Build

```bash
docker build \
  --build-arg NEXT_PUBLIC_SITE_URL=https://example.com \
  --build-arg NEXT_PUBLIC_GITHUB_URL=https://github.com/<user> \
  --build-arg NEXT_PUBLIC_LINKEDIN_URL=https://www.linkedin.com/in/<profile> \
  -t haider-portfolio:$(git rev-parse --short HEAD) .
```

Omit the optional build args to hide the related links. Tag images with the commit so
you can roll back to a previous tag.

### Run with Compose

`compose.yaml` builds the same image and applies the hardening profile: read-only root
filesystem, tmpfs for `/tmp` and `/app/.next/cache` (owned by uid 1001), `cap_drop: ALL`,
`no-new-privileges`, a healthcheck, and `restart: unless-stopped`. Build args are read
from the shell or a `.env` file next to `compose.yaml` (never commit it).

```bash
export NEXT_PUBLIC_SITE_URL=https://example.com
docker compose up --build -d
docker compose ps                         # STATUS should become "healthy"
curl -fsS http://localhost:3000/api/health
docker compose logs -f portfolio
docker compose down
```

Compose publishes `3000:3000` on all interfaces. On a server behind a reverse proxy,
bind to loopback instead (see below).

### Run with `docker run`

```bash
docker run -d --name portfolio --restart unless-stopped \
  --read-only --tmpfs /tmp \
  --tmpfs /app/.next/cache:uid=1001,gid=1001 \
  --cap-drop ALL --security-opt no-new-privileges \
  -p 127.0.0.1:3000:3000 \
  haider-portfolio:<tag>
```

### Verify the container

```bash
docker inspect -f '{{.State.Health.Status}}' portfolio   # healthy
docker exec portfolio id -u                              # 1001 (non-root)
docker exec portfolio sh -c 'command -v npm || echo "no npm"'   # no npm
curl -fsS http://127.0.0.1:3000/api/health
curl -sI http://127.0.0.1:3000/ | grep -iE 'x-frame-options|x-content-type-options|x-powered-by'
```

`x-powered-by` must be absent. This is the same smoke test CI runs, plus a Trivy scan.
To run the e2e suite against a container: `E2E_BASE_URL=http://127.0.0.1:3000 pnpm test:e2e`.

If a `public/` directory is ever added, add a matching `COPY --from=build` line to the
runtime stage; the standalone output does not include it.

## 3. Self-hosted Linux server behind Nginx

Topology: the internet reaches Nginx on 80/443; Nginx terminates TLS and proxies to the
container on `127.0.0.1:3000`. The container is not exposed publicly.

### Prerequisites

- A Linux host with Docker Engine and the Compose plugin, Nginx and certbot installed.
- DNS `A`/`AAAA` records for `example.com` (and `www.example.com` if used) pointing at
  the host; firewall open on 80 and 443 only.

### Step 1: run the container

Build (or load) the image as in section 2, then bind to loopback. With Compose, use an
override file that replaces the published port:

```yaml
# compose.override.yaml (on the server only)
services:
  portfolio:
    ports: !override
      - "127.0.0.1:3000:3000"
```

```bash
docker compose up --build -d
```

or use the `docker run` command above (`-p 127.0.0.1:3000:3000 --restart unless-stopped`).
The restart policy brings the container back after a Docker or host restart; ensure the
Docker service is enabled at boot (`sudo systemctl enable docker`). The `!override` tag
requires a current Docker Compose v2; otherwise edit the `ports` line in a server-local
copy of `compose.yaml`.

### Step 2: obtain a certificate

Create a minimal HTTP-only server block first so certbot can validate the domain, then
issue the certificate with the webroot method:

```bash
sudo mkdir -p /var/www/certbot
sudo certbot certonly --webroot -w /var/www/certbot \
  -d example.com -d www.example.com --agree-tos -m <admin-email> --no-eff-email
sudo systemctl enable --now certbot.timer     # automatic renewal (systemd-based hosts)
sudo certbot renew --dry-run
```

The package's renewal job reloads Nginx via a deploy hook, for example
`sudo sh -c 'printf "#!/bin/sh\nsystemctl reload nginx\n" > /etc/letsencrypt/renewal-hooks/deploy/reload-nginx && chmod +x /etc/letsencrypt/renewal-hooks/deploy/reload-nginx'`.

### Step 3: Nginx server block

Save as `/etc/nginx/sites-available/portfolio` (symlink into `sites-enabled`) or
`/etc/nginx/conf.d/portfolio.conf`, then `sudo nginx -t && sudo systemctl reload nginx`.

```nginx
# HTTP: ACME challenges, then redirect everything to HTTPS.
server {
    listen 80;
    listen [::]:80;
    server_name example.com www.example.com;

    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }

    location / {
        return 301 https://example.com$request_uri;
    }
}

# Redirect www to the apex over HTTPS (drop this block if www is unused).
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    http2 on;
    server_name www.example.com;

    ssl_certificate     /etc/letsencrypt/live/example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;

    return 301 https://example.com$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    http2 on;
    server_name example.com;

    # TLS
    ssl_certificate     /etc/letsencrypt/live/example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_session_timeout 1d;
    ssl_session_cache   shared:SSL:10m;
    ssl_session_tickets off;
    ssl_stapling        on;
    ssl_stapling_verify on;
    resolver            1.1.1.1 9.9.9.9 valid=300s;

    # HSTS: the application does not set it; the edge does. Start with a short
    # max-age while validating, then raise it. Add "preload" only deliberately.
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Compression. Next.js already compresses responses it serves; nginx skips
    # responses that already carry Content-Encoding.
    gzip on;
    gzip_comp_level 5;
    gzip_min_length 1024;
    gzip_vary on;
    gzip_proxied any;
    gzip_types text/plain text/css text/xml application/json application/javascript
               application/xml application/rss+xml application/manifest+json
               image/svg+xml;

    client_max_body_size 1m;

    # Hashed build assets: cache for a year.
    location /_next/static/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host              $host;
        proxy_set_header X-Real-IP         $remote_addr;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_hide_header Cache-Control;
        add_header Cache-Control "public, max-age=31536000, immutable" always;
        # add_header in a location replaces inherited ones; repeat HSTS here.
        add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    }

    # Optional: keep the liveness endpoint private to the host.
    # location = /api/health { allow 127.0.0.1; deny all; proxy_pass http://127.0.0.1:3000; }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host              $host;
        proxy_set_header X-Real-IP         $remote_addr;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host  $host;
        proxy_set_header Connection        "";
        proxy_read_timeout 30s;
    }
}
```

The application already sends `X-Content-Type-Options`, `X-Frame-Options: DENY`,
`Referrer-Policy`, `Permissions-Policy` and `Cross-Origin-Opener-Policy`; Nginx passes
them through. Do not repeat them at the edge unless you remove them from
`next.config.mjs`, to avoid duplicate headers.

### Step 4: verify

```bash
curl -sI http://example.com/ | head -n 3                    # 301 to https
curl -sI https://example.com/ | grep -iE 'strict-transport|x-frame|x-content-type'
curl -fsS https://example.com/api/health
curl -fsS https://example.com/sitemap.xml | head
curl -fsS https://example.com/robots.txt
```

Also check the certificate (`openssl s_client -connect example.com:443 -servername example.com </dev/null | openssl x509 -noout -dates`)
and run `E2E_BASE_URL=https://example.com pnpm test:e2e` from a development machine.

### Updating and rolling back

```bash
git pull --ff-only
docker compose build            # build args still come from the environment or .env
docker compose up -d            # recreates the container; the old one serves until replaced
docker compose ps               # wait for "healthy"
```

Rollback: check out the previous commit and rebuild, or run the previously tagged image
(`docker run ... haider-portfolio:<previous-tag>`). Remove dangling images
periodically with `docker image prune`. Rebuild at least once a year (or on every
content change) so the footer year updates.

## Content Security Policy

HSTS and CSP are intentionally not set by the application; configure them at the edge
(Nginx or Vercel) where they can differ per environment.

Constraints specific to this site:

- Next.js emits inline scripts (hydration and flight data) and `next-themes` injects an
  inline script to avoid a theme flash. A strict `script-src 'self'` would block them.
  Allowing them requires either `'unsafe-inline'` or per-request nonces. Nonces force
  dynamic rendering (via a proxy/middleware), which would give up static generation, so
  `'unsafe-inline'` for scripts is the pragmatic choice for this static site.
- Inline `style` attributes are used (icon colour variables, SVG sizing), so
  `style-src` needs `'unsafe-inline'`.
- Fonts are self-hosted by `next/font`; no external font or script origins are required.
- The blog code highlighter (Shiki) loads a WebAssembly regex engine in the browser,
  which may need `'wasm-unsafe-eval'` in `script-src`. Verify on a page with a code block.
- Blog `image` and `MediaContainer` sources are only external if you make them so;
  extend `img-src` for any origin you use.

Start in report-only mode and watch the browser console or a report endpoint before
enforcing:

```nginx
add_header Content-Security-Policy-Report-Only
  "default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
  always;
```

After a clean period on all page types (home, a case study, a blog post with a code
block, both themes), rename the header to `Content-Security-Policy`. If you add the
header inside the `/_next/static/` location, repeat it there as well, since
`add_header` is not inherited once a location defines its own.

## Operations

| Topic          | Guidance                                                                                                                                                                                           |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Health         | `GET /api/health` returns `{"status":"ok","uptime":<seconds>}` with `no-store`. It reports process liveness only and has no dependencies. Container `HEALTHCHECK` and Compose use it.              |
| Logs           | `docker logs portfolio` / `docker compose logs`. Next.js logs to stdout/stderr.                                                                                                                    |
| Expected noise | Requests to unknown `/projects/*` or `/blog/*` slugs log `Error: Internal: NoFallbackError` while returning a correct 404. This is upstream behaviour with `dynamicParams = false`, not an outage. |
| Resources      | A static site on Node uses little memory; set container limits (`mem_limit`, `cpus`) appropriate to the host if desired.                                                                           |
| Updates        | Dependabot opens PRs (npm weekly, Actions and Docker monthly). Merge after CI is green, then rebuild and redeploy manually.                                                                        |
| Base image     | Rebuild periodically to pick up `node:24-alpine` patches; Trivy in CI flags fixable HIGH/CRITICAL findings.                                                                                        |

## Kubernetes

Kubernetes manifests are intentionally not included. A statically generated portfolio
does not justify running a cluster, and the container already provides the properties
an orchestrator would (health check, non-root user, read-only filesystem). If a cluster
is ever required, the image is directly usable: add a `Deployment` (non-root
`securityContext` with `runAsUser: 1001`, `readOnlyRootFilesystem: true`, `emptyDir`
volumes for `/tmp` and `/app/.next/cache`, `capabilities.drop: [ALL]`,
`allowPrivilegeEscalation: false`), a `Service` on port 3000, an `Ingress` with TLS, and
liveness/readiness probes on `/api/health`. A Helm chart or Kustomize base would be the
natural packaging, and CI would additionally need a registry push step, which is
deliberately absent today.

## Information needed before going live

Production domain (`NEXT_PUBLIC_SITE_URL`), GitHub and LinkedIn URLs, any public
repository or documentation links for case studies, certification providers and dates
(if desired), education dates, and approved blog articles.
