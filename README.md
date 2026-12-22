# Small Business Kit

Free, open source tools for the jobs small businesses put off. No account, no fees, no ads. Each tool runs in the browser, works offline and keeps its data on the owner's device.

**[Open Small Business Kit](https://swethasubbs-creator.github.io/small-business-kit/)**

[Watch the 1-minute video](assets/video/launch-55s.mp4) (MP4, 1.6 MB, no speech; every line is on screen). It also plays on the home page.

| Tool | What it does |
| --- | --- |
| [Get Paid](https://github.com/Swethasubbs-creator/get-paid) | Invoices and quotes in any currency, a what's-owed view, and late payment reminders that go from friendly to firm. |
| [AI Safe-Use Kit](https://github.com/Swethasubbs-creator/ai-safe-use-kit) | Hide private details before pasting into an AI tool, write a one-page AI policy, and check an AI tool before your team uses it. |
| [Review Reply Helper](https://github.com/Swethasubbs-creator/review-reply-helper) | Specific, human replies to customer reviews, with or without your own AI, plus a fair review request link and QR card. |
| [Price It Right](https://github.com/Swethasubbs-creator/price-it-right) | Work out a price from your costs, your time, card fees and sales tax, see what you keep, and check break-even and discounts. |
| [Shift Planner](https://github.com/Swethasubbs-creator/shift-planner) | Your team's weekly schedule with hours and wages as you go, clash and rest checks, and a schedule to paste into your group chat or print. |

This repo is the home page that ties them together. Each tool lives in its own repo and works on its own.

## Who it's for

Owners and small teams anywhere who want a few good tools without another subscription: freelancers, trades, shops, cafes, studios and offices. It's also for the people who advise them, like small business centres, bookkeepers and mentors, who can share the tools freely.

## The promise

- **No sign-up.** Open it and start.
- **Your data stays with you.** Saved in the browser, on the device. No server, analytics or cookies.
- **Works offline,** and installs like an app on a phone or computer.
- **Any country.** Any currency, the owner's own tax rates and date format.
- **Free and open source,** MIT licensed.

The one exception to "nothing leaves your device": Get Paid and Review Reply Helper can use the owner's own AI key or a local model, if they turn it on. Then text goes from their browser straight to that AI and nowhere else. Each tool's security policy blocks every other address.

## "Made with Small Business Kit"

Get Paid adds a small "Made with Small Business Kit" line to the bottom of invoices, and Review Reply Helper adds one to the counter card. It's how other owners find the tools. Both have an off switch, and the choice is saved.

## Common questions

**Why separate tools and not one app?** Each one does one job well, can be used on its own, and can be shared with a single link. The home page ties them together and installs like an app.

**Is any of it paid?** No. Everything is free and MIT licensed. There's no paid tier.

**Where's my data?** In the browser on the device you used. No tool has a server or an account, so nobody else, including the maker, can see it.

**Can I host my own copy?** Yes. Fork a repo and turn on GitHub Pages, as described below.

## Roadmap

New tools come from the problems owners raise most. Ideas being looked at, not promises:

- **Scam Check:** paste a suspicious invoice, email or text and get the warning signs in plain words.
- **Cash Runway:** a simple view of how many weeks of cash you have and what changes it.
- Translations across all the tools.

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
