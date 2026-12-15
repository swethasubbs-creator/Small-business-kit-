# Contributing

Thanks for helping. This repo is only the home page; most changes belong in a tool's own repo:

- [Get Paid](https://github.com/Swethasubbs-creator/get-paid)
- [AI Safe-Use Kit](https://github.com/Swethasubbs-creator/ai-safe-use-kit)
- [Review Reply Helper](https://github.com/Swethasubbs-creator/review-reply-helper)

## Ground rules for the home page

- **No network requests and no third-party scripts, fonts or analytics.** The page's security policy is `connect-src 'none'`.
- **Say only what the tools really do.** If a tool changes, update its card.
- **Accessible by default.** Keyboard friendly, labelled, and at least 4.5:1 contrast.
- **Plain words.** Write for a shop owner.

## Making a change

1. Open an issue first for anything bigger than a small fix.
2. Make the change on a branch, run `npm test`, and bump `VERSION` in `sw.js` if you changed a file the page loads.
3. Open a pull request that says what changed and why.

## Ideas we'd welcome

- Translations of the home page.
- A short "which tool do I need?" section.
- Screenshots of each tool, kept small.
