# Harding Labs: Landing Page

The marketing site for **Harding Labs**, an AI consultancy that builds custom AI agents for businesses. It lays out the services and process, uses the studio's live products ([StageSnap](https://stagesnap.xyz) and [Vibecation](https://vibecation.xyz)) as proof of work, and books free assessment calls.

**Live:** [hardinglabs.io](https://hardinglabs.io)

## Highlights

- Animated hero with SVG circuit traces and a branded loading animation
- Interactive before/after slider for StageSnap's AI staging results
- Scroll-reveal sections for the blueprint demo, services, the work, the client process, and contact
- Interactive agent blueprint: a visitor enters a company website and gets proposed agents, with hand-drafted examples for Allbirds, Linear, and sweetgreen
- Fully static and responsive, with no client-side data fetching

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Vercel

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # vitest: pipeline, handler, analytics, call funnel
```

To exercise the blueprint pipeline locally without a model key, run with `THIRTY_MOCK=1`. That flag is ignored when `VERCEL_ENV=production`.

## Blueprint demo

The tool lives at `/blueprint`. It is a port of the pipeline on [davin.io](https://davin.io) (`davinharding/davin-portfolio`, `src/lib/thirty`). The sites deploy separately, so the code is copied here rather than shared as a package.

Live runs stay off until these are set in the deployment (do not commit them):

| Variable | Required | What it does |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | Yes, for live runs | Model calls. Research defaults to `claude-haiku-5-5`, the blueprint to `claude-sonnet-5-5`. |
| `THIRTY_IP_SALT` | Yes, in production | Secret salt for hashing visitor IPs before they are used as rate-limit keys. Any long random string. Live runs stay off in production without it. |
| `KV_REST_API_URL` and `KV_REST_API_TOKEN` | Yes, in production | Upstash Redis (Vercel KV) for rate limits, the spend cap, locks, and saved blueprints. `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` work in place of the KV pair. |

Optional:

| Variable | Default | What it does |
| --- | --- | --- |
| `THIRTY_MONTHLY_BUDGET_USD` | `10` | Spend cap. `0` switches live runs off. |
| `THIRTY_DAILY_RUNS` | `40` | Site-wide live runs per UTC day. |
| `THIRTY_IP_DAILY_RUNS` | `3` | Live runs per visitor per UTC day. |
| `THIRTY_MODEL_RESEARCH` | `claude-haiku-5-5` | Research model. |
| `THIRTY_MODEL_BLUEPRINT` | `claude-sonnet-5-5` | Blueprint model. |
| `THIRTY_EFFORT_BLUEPRINT` | `low` | `low`, `medium`, `high`, `xhigh`, or `max`. |
| `THIRTY_LIVE` | `on` | `off` disables live runs. Examples still open. |
| `THIRTY_USER_AGENT` | `Mozilla/5.0 (compatible; BlueprintBot/1.0)` | User agent used when reading a site. |

Analytics (optional; without a key nothing is sent to PostHog):

| Variable | Default | What it does |
| --- | --- | --- |
| `NEXT_PUBLIC_POSTHOG_KEY` | empty | PostHog project token (public). Browser events go through the `/relay-hl` rewrite in `next.config.ts`; run events are sent from the server. |
| `NEXT_PUBLIC_POSTHOG_HOST` | `https://us.i.posthog.com` | PostHog ingest host for server-side events. |

Events: `blueprint_started`, `blueprint_done`, `blueprint_failed`, `example_opened`, `blueprint_cta_call` (with `from`), and on `/call` the Calendly funnel `call_calendar_viewed`, `call_time_selected`, `call_booked`, `call_link_opened`. The server adds `blueprint_run` (outcome, cost, tokens, timing) and `blueprint_cache_hit`. Visit any page with `?internal=1` to mark your browser as internal in PostHog; `?internal=0` clears it.

Each blueprint has its own page at `/b/<slug>` with a social preview image. Every booking button goes through `/call`, which embeds Calendly and tags the booking with the blueprint that led there.

The route allows 90 seconds (`maxDuration`). On Vercel Hobby the platform caps a function at 60 seconds, which is also the pipeline's own deadline. A plan that allows 90 seconds gives the response time to finish after the deadline.

Hand-drafted examples do not need any of these variables. Without the required ones, the form says live blueprints are off and the examples still open.

## Layout

```text
src/app/          home page, /blueprint tool, /b/[slug] blueprint pages, /call, /sorry/[code], api/blueprint
src/components/   site header and footer, CircuitTraces, LoadingAnimation, Reveal
src/components/demo/  blueprint stage (form and drawing), blueprint view, org chart, agent cards, run receipt
src/lib/thirty/   blueprint pipeline (ported from davin.io), call funnel
src/lib/analytics/  PostHog client and server capture
docs/             design notes
```

---

<sub>Built by [Davin Harding](https://davin.io) · [Harding Labs on GitHub](https://github.com/Harding-Labs)</sub>
