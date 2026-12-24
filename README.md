# T3rnel Browser

**Is your AI agent stuck at a login page you got past this morning?**

T3rnel Browser lets your AI work in the browser you already use, on the sites you're already signed in to. It is a browser extension for web developers, QA testers and anyone using an AI agent such as Claude Code, Cursor or Cline.

You don't hand over a password, and there's no second browser to set up. Browser control is free, with no limit and no account.

[Website](https://browser.t3ratech.co.zw/) · [Manual](https://browser.t3ratech.co.zw/manual.html) · [All 107 tools](https://browser.t3ratech.co.zw/tools.html) · [Pricing](https://browser.t3ratech.co.zw/pricing.html) · [FAQ](https://browser.t3ratech.co.zw/faq.html)

## Install

1. Add the extension from your browser's store:
   [Chrome, Brave and Chromium](https://chromewebstore.google.com/detail/egpckhdpkoeimoekciejbmbbcackhdmd) ·
   [Edge](https://microsoftedge.microsoft.com/addons/detail/t3rnel-browser/dnplmolfblplbeclnglmjamppekpbcjo) ·
   [Firefox](https://addons.mozilla.org/firefox/addon/t3rnel-browser/)
2. Add the free, open source helper to your AI app as an MCP server. You need Node.js 20 or newer.

   ```json
   {
     "mcpServers": {
       "t3rnel-session": { "command": "npx", "args": ["-y", "@t3ratech/mcp-session-bridge"] }
     }
   }
   ```

3. Ask your AI about the page you have open.

## What you can do

- **Find a bug behind a login.** Your agent opens the page, reads the console errors and failed requests, and tells you what broke.
- **Copy the styles of anything.** Hover to inspect, click to copy, as CSS, Tailwind classes or component code.
- **Capture a whole page.** One image from top to bottom, with sticky headers shown once.
- **Turn a click-through into a test.** Record it once, replay it whenever the code changes.
- **Check a page.** Missing image descriptions, unlabelled fields, broken links and spelling.

The extension works without an AI too.

## Free and paid

| | Free | Basic, $29.99 a month |
|---|---|---|
| AI browser control | Unlimited, no account | Unlimited |
| CSS inspector, full page capture, Markdown viewer, page checks, recorder | Three uses a month, shared, with a free account | No monthly limit |
| React inspector, form filler, colour picker, encrypted vault, test export and the other Pro tools | No | Yes |
| Browsers | Up to five signed in | Up to five signed in |

One plan, three products: it also unlocks Basic in T3rnel Power Testing and T3rnel Connectors when you sign in with the same account. Prices are in US dollars before tax. The [pricing page](https://browser.t3ratech.co.zw/pricing.html) has the current list, including Pro, Team and Enterprise.

## What it can't do

- It isn't an AI. You bring your own AI app.
- It can't solve CAPTCHAs, get into accounts you don't have access to, or work on the browser's own pages.
- On Firefox, an agent can't read console messages or network requests, upload files or save a page as a PDF.

## Privacy

Pages, screenshots, recordings and settings stay in your browser. T3raTech never receives page content, page addresses or passwords. What your agent reads goes to the AI app you connected, under that app's terms. The [privacy policy](https://browser.t3ratech.co.zw/privacy.html) lists everything our service does receive.

## About this repository

It holds the published website, built from the product's source, and the release downloads. Report a problem or ask for a feature in [Issues](https://github.com/t3ratech/t3rnel-browser-plugin/issues). The helper has its own repository: [mcp-session-bridge](https://github.com/t3ratech/mcp-session-bridge).
