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
| `photos/` | All photos: `bg-*` scene backgrounds and `bg-breath`, `in-*` inner-page block photos (also used for the home tiles), `ufuk.png` portrait |

## Home page scenes

Scenes overlap by one viewport: each next stage slides up over the previous one while the previous keeps moving, so the screen is never left empty. Timelines are written in viewports of scroll (`update(t)`).

1. **Banner** (4.2): one line per scroll, all the same size, in the middle of the screen ("Run the shift.", "Keep the record.", "Get your time back."); the old line slides out left, skewed and stretched. A fast scroll stops after the third line. The window keeps rising while the next scene cuts it.
2. **KUS** (7): five photos fly in one by one from outside the screen, from different sides; the background photo opens from the centre and the photos leave through the far side. At 80% open the ring starts, at a quarter of the ring the phone and desktop screens arrive, the words come last over a light shade; past half of the ring the photo softens.
3. **sortID** (8): wide photos strung on a diagonal glide up and to the right beside the recurring-check sentence, then the same photo, ring, screens and words sequence (shade from the right).
4. **Breath** (3.2, not in the dots): a black stage with "Nothing here should depend on someone remembering."; the seven area icons fly up through it, then the purple photo opens and the sentence turns negative over it.
5. **relayID** (7) and 6. **tipID** (7): the product sequence with their own photos and rings.
7. **Together** (4.2): the four tools light up one by one and each one's phone appears above it; a fast scroll stops when tipID is lit.
8. **About** (3.4): three lines and the paragraph, with the portrait on the right; a fast scroll stops when the paragraph is in.
9. **Let's talk** (plain): the portrait stays in place.

The fixed UI is the logo, MENU, the dots rail and the Contact pill.

## Inner pages

The content scrolls smoothly (an eased copy of the scroll position moves a fixed layer). Hero photo with the product headline; for sortID, "Seven areas, one record." with the seven icons flying up at different depths and speeds; then 330vh blocks where a second photo wipes up from the bottom while the text turns over (sides alternate), each block sliding away at half speed under the next; then the end section with Contact, Back to home and the other three tools.

## Photos

No grain on photos; every photo is slightly desaturated. Home tiles are chosen from the inner-page photos for now; `../docs/06-FOTOGRAF-PROMPTLARI.md` holds the prompts for new ones. `photos/ufuk.png` is the portrait.
