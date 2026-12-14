# Seth Addo · Field notes

[www.sethaddo.com](https://www.sethaddo.com/) is a Next.js portfolio with an illustrated project index, experience timeline and community photo journal.

Use `npm ci` and `npm run dev` for development. Run `npm run lint` and `npm run build` before previewing with `npm start`.

Update the public URL, navigation and profile links in `config/site.ts`. Project and career records live in `lib/data.ts`. Keep private contact information, the original résumé and client screenshots out of the public build.

The Open source page reads public pull requests from GitHub search and refreshes about once a day. Exclusions, highlights and PR notes live in `lib/contributions.ts`, which is also the fallback when GitHub is unavailable. An optional `GITHUB_TOKEN` environment variable raises the rate limit. Never commit one.
