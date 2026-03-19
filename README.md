# YouTube Minimal

A Brave/Chrome extension that strips YouTube down to what actually matters — no Shorts, no algorithmic slop, just your subscriptions and search.

## What it removes

- **Shorts** — shelves, sidebar nav link, search/channel tabs, and `/shorts/` URL redirects to normal player
- **Merch & membership shelves** — no more buy-my-stuff banners mid-page
- **Ad slot placeholders** — the gaps ads leave behind
- **Editorial/trending shelves** — curated content you didn't ask for

## Toggleable via popup

| Option | Default | Description |
|---|---|---|
| Hide Sidebar | On | Removes the recommended queue on watch pages |
| Hide End Cards | On | Removes overlay cards at the end of videos |
| Hide Category Chips | Off | Removes the filter bar on the homepage |
| Hide Notification Badge | On | Removes the red count on the bell icon |

## Install

> No store listing — load it manually in 30 seconds.

1. Download or clone this repo
2. Open `brave://extensions/` (or `chrome://extensions/`)
3. Enable **Developer mode** (toggle in the top-right)
4. Click **Load unpacked** and select the repo folder
5. Navigate to YouTube — done

## Why not just use uBlock Origin?

You can, and you should. This extension is focused specifically on the YouTube experience as a whole rather than ad blocking. It also redirects Shorts URLs directly to the standard player, which filter lists alone don't do.

## Contributing

Pull requests welcome. YouTube's DOM changes constantly — if a selector breaks, open an issue or PR with the updated one.

## License

MIT
