This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Legal document page

`/legal/documento?id=<documentId>` shows the exact legal document version a person accepted (it may not be the current one). It is the target of the button in the backend's legal-acceptance email, sent to both clients and providers.

- Data: `GET {API_LANDING}/{API_LANDING_V}/legal/documents/:id` (public, no auth), fetched server-side only.
- `id` is validated as a UUID before calling the API. A missing/invalid id, `400` or `404` renders the "not found" state; network errors, timeouts and `5xx` render the error state with a retry link.
- Caching: found documents are immutable by id, so they are cached with `cacheLife("max")`; "not found" is cached with `cacheLife("minutes")`; errors are never cached.
- The page is `noindex, nofollow` and is not listed in the sitemap.

### Current legal documents (`/terminos`, `/privacidad`, `/manual-de-disputas`)

Footer links. Each page reads `GET /legal/documents` and renders the current document of its type (`TERMS`, `PRIVACY`, `CONFLICT_RESOLUTION_MANUAL`), so the text always matches the backend. Cached with `cacheLife("hours")`: a new version shows up within an hour. If the API fails and nothing is cached, the error state with a retry link is shown. These pages are indexable and listed in the sitemap.

### Environment variables

| Variable | Required | Example | Notes |
| --- | --- | --- | --- |
| `API_LANDING` | Yes, for the legal pages | `https://api.example.com` | API origin, no trailing slash. Server-only (read at request time). |
| `API_LANDING_V` | No | `api/v1` | API path prefix. Defaults to `api/v1`. |

| `NEXT_PUBLIC_API_LANDING` | Yes, for the contact form | `https://api.example.com` | Same origin as `API_LANDING`, exposed to the browser. Inlined at build time. |
| `NEXT_PUBLIC_API_LANDING_V` | No | `api/v1` | Defaults to `api/v1`. |

Same split as `NEXT_PUBLIC_API_CLIENT(_V)` / `NEXT_PUBLIC_API_PROVIDER(_V)` in liv-client-web / liv-provider-web. The legal pages read the API server-side (`API_LANDING`); only the contact form calls it from the browser (`NEXT_PUBLIC_API_LANDING`).

## Contact form

The "Estamos para ayudarte" section (`#contacto`) sends `POST {NEXT_PUBLIC_API_LANDING}/{NEXT_PUBLIC_API_LANDING_V}/contact` (public, no auth); the backend emails the LIV inbox and answers `204`.

- Called from the browser on purpose: the backend rate-limits per IP, and a server-side call would make every visitor share the landing server's IP.
- The landing origin must be allowed in the backend's CORS config; otherwise the request fails as a network error.
- Client validation mirrors the backend (`name`, `email`, `message` required; `company`, `phone` optional and omitted when empty). `400 VALIDATION_ERROR` `details[]` are shown per field, `429` shows a retry hint from `Retry-After`, anything else shows the error state with the `mailto:` fallback.

### Backend configuration

Set `FRONTEND_LEGAL_DOCUMENT_URL` in the backend to `<landing origin>/legal/documento` (for example `https://liv-landing.netlify.app/legal/documento`). The backend appends `?id=<documentId>`.

## Identity verification return page

`/verificacion-de-identidad` is where the provider's phone lands after finishing identity verification (KYC) in the verification service. It only tells the provider to go back to the computer, where the provider web shows the result.

- Static and public: no session, no API calls. The phone does not have the provider's session.
- The verification service appends `verificationSessionId` and `status` to the URL. They are not trusted and the page ignores them; the result is always read by the provider web with `GET /provider/kyc`.
- The page is `noindex, nofollow` and is not listed in the sitemap.

### Backend configuration

Give the backend team `<landing origin>/verificacion-de-identidad` (for example `https://liv-landing.netlify.app/verificacion-de-identidad`) as the phone return URL of the verification service. It must be `https` in production.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
