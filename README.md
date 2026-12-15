# Small Business Kit

Free, open source tools for the jobs small businesses put off. No account, no fees, no ads. Each tool runs in the browser, works offline and keeps its data on the owner's device.

**[Open Small Business Kit](https://swethasubbs-creator.github.io/small-business-kit/)**

| Tool | What it does |
| --- | --- |
| [Get Paid](https://github.com/Swethasubbs-creator/get-paid) | Invoices and quotes in any currency, a what's-owed view, and late payment reminders that go from friendly to firm. |
| [AI Safe-Use Kit](https://github.com/Swethasubbs-creator/ai-safe-use-kit) | Hide private details before pasting into an AI tool, write a one-page AI policy, and check an AI tool before your team uses it. |
| [Review Reply Helper](https://github.com/Swethasubbs-creator/review-reply-helper) | Specific, human replies to customer reviews, with or without your own AI, plus a fair review request link and QR card. |

This repo is the home page that ties them together. Each tool lives in its own repo and works on its own.

## The promise

- **No sign-up.** Open it and start.
- **Your data stays with you.** Saved in the browser, on the device. No server, analytics or cookies.
- **Works offline,** and installs like an app on a phone or computer.
- **Any country.** Any currency, the owner's own tax rates and date format.
- **Free and open source,** MIT licensed.

The one exception to "nothing leaves your device": Get Paid and Review Reply Helper can use the owner's own AI key or a local model, if they turn it on. Then text goes from their browser straight to that AI and nowhere else. Each tool's security policy blocks every other address.

## "Made with Small Business Kit"

Get Paid adds a small "Made with Small Business Kit" line to the bottom of invoices, and Review Reply Helper adds one to the counter card. It's how other owners find the tools. Both have an off switch, and the choice is saved.

## Run it

Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

## Publishing

The `pages` workflow publishes the site to GitHub Pages on every push to `main`. One-time setup: repo Settings > Pages > Source: GitHub Actions. Do the same in each tool's repo.

**Using your own domain later.** Add a `CNAME` file containing the domain (for example `tools.example.com`) to the site files, point the domain's DNS at GitHub Pages, and set it under Settings > Pages. Then update the `canonical`, `og:url` and `og:image` addresses in each tool's `index.html`, and add a `robots.txt` and `sitemap.xml` at the domain's root.

## Tests

```sh
npm install   # only needed for the install button test (jsdom)
npm test
```

The tests check that every link, icon and offline file exists, the structured data parses, and the page makes no network requests.

## Adding a tool

1. Build it in its own repo with the shared `assets/kit.css`, the same promise and a test suite.
2. Copy its `assets/icon.svg` here as `assets/tools/<repo>.svg`.
3. Add a card to `index.html`, an entry to the `hasPart` list and the manifest `shortcuts`, and the icon to `sw.js`.
4. Bump `VERSION` in `sw.js` and run `npm test`.

## License

MIT. See [LICENSE](LICENSE).
