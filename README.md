# companyID site

Showcase site for the companyID tools (KUS, sortID, relayID, tipID). Plain HTML, CSS and JavaScript, no build step. Desktop only.

## Run

Serve the folder with any static server and open it in a browser:

```bash
cd ~/Desktop/companyID-web/site && python3 -m http.server 8766
```

Then open http://localhost:8766/ . To compare with the prototype, serve `../reference` on another port (for example 8765).

Fonts come from Google Fonts (Geist 300/400/500/600), so the machine needs an internet connection.

## Files

| File | What it holds |
|---|---|
| `index.html` | Home page: scene CSS, the scene engine (`addScene`, `layout`, frame loop) and every scene |
| `site.css` | Shared styles: tokens, reset, grain, fixed UI, menu, roll buttons, ring, app screens, photo layers, paragraph gradients |
| `site.js` | Shared script on the global `CID`: utilities, grain, product data, screens, rings, button roll, intro, fixed UI and menu, inner-page copy, blocks and `CID.innerPage` |
| `kus.html`, `sort.html`, `relay.html`, `tip.html` | Inner page shells; each calls `CID.innerPage('<key>')` |
| `contact.html` | Contact page |
| `assets/` | companyID, sortID, relayID and tipID logos and the seven sortID area icons |
| `photos/` | All photos: `bg-*` scene backgrounds, `s-*` small home tiles, `in-*` inner-page block photos, `bg-breath` |

## Home page scenes

Heights are in viewports; scenes overlap by one viewport and each has a sticky 100vh stage.

1. **Intro / banner** (4): a framed colour window grows 20% while "Run the shift.", "Keep the record.", "Get your time back." cut in at .12, .3 and .48, then the banner lifts away.
2. **KUS** (9): five small photos arrive one after another, the background photo opens from the centre, then the screens, the copy and the roster ring.
3. **sortID** (9): photos rise through the middle one at a time beside the recurring-check sentence, then the same photo, screens, copy and ring sequence.
4. **Breath** (3, not counted in the dots): a purple-tinted photo opens and "Nothing here should depend on someone remembering." fades in.
5. **relayID** (9): the product scene with its own tile direction and the handover ring.
6. **tipID** (9): the product scene, mirrored, with the tip-share ring.
7. **Together** (3.4): "One shift. Four tools. One record." with a line filling and the four tools lighting up in turn.
8. **About** (2.4): three headline lines and the studio paragraph fade in.
9. **Contact** (plain): "Let's talk." and the Contact button.

The fixed UI (logo, MENU, dots rail, counter "01 / 08", Contact pill, SCROLL hint) sits above every scene; the counter and dots follow the eight counted scenes.

## Inner pages

Hero photo with the product headline, then 330vh blocks where a second photo wipes up from the bottom while the text turns over (two turns per block, sides alternate), sortID's "Seven areas, one record." icon section, and the end section with Contact, Back to home and links to the other three tools.
