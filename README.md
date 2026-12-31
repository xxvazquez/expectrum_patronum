# expectrumnum

Autism support in Europe, one country at a time: assessment, school, benefits, therapy and activities, based on law, official registers and published research.

| Country | Page | Last checked |
| --- | --- | --- |
| Poland | [poland/index.html](poland/index.html) | 31 December 2026 |

The page is in English only: no Polish words except names of places, organisations and websites. It gives general information, not legal, medical or psychological advice.

## Open it

Download the repository and open `index.html` in a browser. There is nothing to install or build. The page sets no cookies, loads nothing from other sites and has no visitor tracking. GitHub’s own privacy rules apply when you use the repository.

## Folders

| Path | Contents |
| --- | --- |
| `index.html` | Sends visitors to the Poland page |
| `404.html` | Shown for an address that does not exist, when the site is published on GitHub Pages |
| `poland/index.html` | Text and structure of the Poland page |
| `poland/data.js` | Step finder answers and directory entries for Poland |
| `poland/map.js` | Outlines of the 16 regions for the map |
| `assets/css/` | Shared styles: `tokens`, `base`, `layout`, `components`, `home`, `topic`, `places` |
| `assets/js/` | Shared scripts: search, navigation, step finder, directory filters and map, dot chart |
| `assets/fonts/`, `assets/img/` | Typefaces, logo, home screen icon and an unused image for link previews |
| `licenses/` | Licences of third-party assets |

## Update the content

- **Text, amounts and sources:** edit `poland/index.html`, and update "Last checked" and "Based on" at the top of that topic. After checking the whole site, also update the date at the top of the About page and in the table above.
- **Directory entries and next steps:** edit `poland/data.js`. Check each place on its own website, in an official register or in the Porozumienie Autyzm-Polska directory. Name it in `source`, and set `checked` to the day you confirmed the name and phone number there; without it the page says "not recorded". Set `ages` only when the source states them; without it the place appears under "Not stated". A private clinic also has `maps`, the Google Maps search behind its reviews link. Don't copy ratings into the file: they change daily.
- **Search:** it reads the page and the directory, so new sections and entries appear by themselves. A new section needs an `id` on its block. Extra search words for a topic, Polish ones included, go in its `data-search`.
- **Overviews:** the numbered routes under School and Disability ruling, the benefits table under Benefits and the age table on the start page repeat amounts and deadlines from the text, so change them together.
- **Phone numbers:** write them in `info` as "Phone 22 825 87 30". The page turns them into links that call.
- **Colours, spacing and type sizes:** edit `assets/css/tokens.css`. See [Design](#design).

## Design

| Element | Rule |
| --- | --- |
| Typefaces | All text is in the sans. The handwriting is only for the site name in the header, and its font file holds only those letters. |
| Colour | One accent, plum, means "you can click this". Its tint marks what is chosen or applies. Dark text is for reading, grey for sources, dates and labels. A beige panel marks warnings and deadlines. |
| Corners | Every button, field, box and highlight uses `--r`. |
| Page title | Every screen starts with `title`: what the page covers on the left, when it was checked on the right. |
| Routes | A process with an order is a numbered line: `<ol class="route">`, plus `across` to lay it out sideways on wide screens. |
| Grid | The page is split into thirds: section titles in the first, text in the other two. Two short sections of similar length can sit side by side in `pairs`. |

## Known gaps

- No Polish lawyer, clinician or autistic person has reviewed the page yet.
- No official source was found for an adult assessment route, or for which benefits can be combined.
- Screen readers, Safari and Firefox have not been tested.
- The care allowance of 215.84 zł comes from an official page last updated in January 2024.

## Report a mistake

[Open an issue](https://github.com/xxvazquez/expectrum_patronum/issues/new) with a source that shows the correct information. Issues are public, so leave out private details. The About page links to the same form.

## Licences

The first two rows cover this project’s own work. The third-party assets below them keep their own licences. None of these licences covers linked pages and documents, organisations’ names and logos, or personal data.

| What | Licence |
| --- | --- |
| Code | [MIT](LICENSE) |
| Text and directory | [CC BY 4.0](LICENSE-CONTENT.txt): reuse and translate it if you credit expectrumnum, link to the licence and say what you changed |
| Logo symbol and icons, [Phosphor](https://phosphoricons.com/) | [MIT](licenses/phosphor-MIT.txt) |
| Typeface, [Atkinson Hyperlegible Next](https://github.com/googlefonts/atkinson-hyperlegible-next) | [SIL Open Font License 1.1](licenses/atkinson-OFL.txt) |
| Typeface for the name in the header, [Borel](https://fonts.google.com/specimen/Borel) | [SIL Open Font License 1.1](licenses/borel-OFL.txt) |
| Region map, simplified from [polska-geojson](https://github.com/ppatrzyk/polska-geojson) | [MIT](licenses/polska-geojson-MIT.txt) |
