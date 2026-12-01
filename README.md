# Pocketwize website

The public site at getpocketwize.com: home page, waitlist, Terms, Privacy Policy and Security pages. Built with Next.js.

## Run locally

```bash
npm install
npm run dev
```

## Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Notes

- Legal pages (`app/terms`, `app/privacy`) change only with sign-off. Their effective date is in `app/legal.ts`.
- The Privacy Policy names categories of providers, not vendors. The vendor list is given on request.
- No secrets in the code; server keys live in the hosting settings.
