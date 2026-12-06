# Coltivio Web

The web app for [Coltivio](https://coltivio.ch) — open-source farm management software built by farmers, for farmers.

Deployed at `app.coltivio.ch`. The landing page lives in [coltivio-landing](https://github.com/coltivio/coltivio-landing). The companion mobile app (iOS/Android) lives in a separate repository.

## Features

**Mobile app (via this web app)**
- Field work: plot management, crop rotation planning, field activity logging, Excel export
- Animal husbandry: livestock overview, treatment journal with withdrawal periods, turnout journal, official exports

**Web app**
- Contact management with labels
- Order book (track deliveries and payments)
- Sponsorship management with newsletter dispatch

## Tech stack

- **Web app:** React 19, TanStack Router, TanStack Query, Supabase, Tailwind CSS v4, shadcn/ui, MapLibre GL, Vite 7
- **Auth & DB:** Supabase (PostgreSQL + Row Level Security)
- **Deployment:** Cloudflare Pages

## Getting started

**Prerequisites:** Node.js 20+, pnpm 9+

```sh
git clone https://github.com/coltivio/coltivio-web
cd coltivio-web
pnpm install
```

Copy the environment file and fill in your Supabase credentials:

```sh
cp .env.example .env
```

```sh
# Run the web app (http://localhost:4000)
pnpm dev
```

## Docker

Build the image once; application configuration is provided when the container starts, so you can reuse the same image across environments:

```sh
docker build -t coltivio-web .
```

Run the static web app at <http://localhost:8080>, passing the public client configuration at runtime:

```sh
docker run --rm -p 8080:8080 \
  -e VITE_SUPABASE_URL=http://localhost:54321 \
  -e VITE_SUPABASE_ANON_KEY=<local-anon-key> \
  -e VITE_API_URL=http://localhost:8000 \
  coltivio-web
```

For the local API and Supabase-compatible Auth proxy, use the API URL and Auth proxy URL shown above. Obtain the local anon key from the API repository's `bootstrap` logs. The values are injected into a runtime config file when the container starts; changing them only requires restarting the container, not rebuilding the image. Since this is browser-side configuration, these values are visible to users; never pass private server secrets here. Ensure the URLs are reachable from the user's browser (for example, `localhost` refers to the browser's own machine).

## Environment variables

For local development and Docker runtime configuration:

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_API_URL=
```

## i18n

The app supports German (default), French, Italian, and English. Translations live in `src/i18n/locales/`.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[AGPL-3.0 with Commons Clause](./LICENSE) — free to use and self-host, not for resale.
