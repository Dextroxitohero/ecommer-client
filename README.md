# NOVA ATELIER — Storefront

A responsive fashion and accessories catalog built with Next.js. It renders the home page, the product catalog (search, filters, sorting and pagination) and product detail pages on the server, using data from a separate Express REST API backed by PostgreSQL. A local-only admin panel lets you list and create categories and brands. Prices are stored in cents and displayed in MXN.

## Tech stack

- **Next.js 16** (App Router, Server Components) with **React 19**
- **TypeScript** (strict mode)
- **Tailwind CSS 4** and **shadcn/ui** components, with **Lucide** icons
- **Axios** for admin forms; native `fetch` for server-side data
- **ESLint** and **Prettier**
- **Node.js 22 LTS** and **npm**

## Getting started

1. Start the backend API (see the backend repository) and make sure `GET http://127.0.0.1:5000/health` returns `{"status":"ok"}`.

2. Install the dependencies:

   ```bash
   npm ci
   ```

3. Create your local environment file:

   ```bash
   cp .env.example .env.local
   ```

   | Variable                   | Description                                                                    |
   | -------------------------- | ------------------------------------------------------------------------------ |
   | `API_BASE_URL`             | API URL used by the Next.js server, e.g. `http://127.0.0.1:5000/api/v1`        |
   | `NEXT_PUBLIC_API_BASE_URL` | API URL used by the browser (admin forms), e.g. `http://localhost:5000/api/v1` |
   | `ENABLE_DEMO_ADMIN`        | Set to `true` to enable the admin panel (default `false`)                      |

4. Run the app:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

   For a production build, run `npm run build` and then `npm start`.

5. _(Optional)_ To use the admin panel, set `ENABLE_DEMO_ADMIN=true` in both this app's `.env.local` and the API's `.env`, restart both, and open [http://localhost:3000/admin](http://localhost:3000/admin). The panel has no authentication and is intended for local use only.

Other scripts: `npm run lint` and `npm run typecheck`.
