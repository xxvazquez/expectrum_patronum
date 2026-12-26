# expectrumnum

Autism support in Europe, one country at a time: assessment, school, benefits, therapy and activities, based on law, official registers and published research.

| Country | Page | Last checked |
| --- | --- | --- |
| Poland | [poland/index.html](poland/index.html) | 26 December 2026 |

The page is in English. It gives general information, not medical or legal advice.

## Open it

Download the repository and open `index.html` in a browser. There is nothing to install or build. The page loads nothing from other sites and collects no personal data.

## Folders

| Path | Contents |
| --- | --- |
| `index.html` | Sends visitors to the Poland page |
| `poland/index.html` | Text and structure of the Poland page |
| `poland/data.js` | Step finder answers and directory entries for Poland |
| `poland/map.js` | Outlines of the 16 regions for the map |
| `assets/css/` | Shared styles: `tokens`, `base`, `layout`, `components`, `home`, `topic`, `places` |
| `assets/js/` | Shared scripts: search, navigation, list of page sections, step finder, directory filters and map, dot chart |
| `assets/fonts/`, `assets/img/` | Typefaces, logo and photos |
| `licenses/` | Licences of third-party assets |

## Update the content

- **Text, amounts and sources:** edit `poland/index.html`, and update "Last checked" and "Based on" at the top of that topic. After checking the whole site, also update the date at the top of the About page and in the table above.
- **Directory entries and next steps:** edit `poland/data.js`. Check each place on its own website, in an official register or in the Porozumienie Autyzm-Polska directory. Name it in `source`, and set `checked` to the day you confirmed the name and phone number there; without it the page says "not recorded". Set `ages` only when the source states them; without it the place appears under "Not stated". A private clinic also has `maps`, the Google Maps search behind its reviews link. Don't copy ratings into the file: they change daily.
- **Search:** it reads the page and the directory, so new sections and entries appear by themselves. A new section needs an `id` on its block; the "On this page" list picks it up from there. Extra search words for a topic go in its `data-search`.
- **Key facts:** the figures at the top of each topic and in the start page topic list repeat amounts and deadlines from the text, so change them together.
- **Colours, spacing and type sizes:** edit `assets/css/tokens.css`. Each group of topics has its own tint: sage, straw or heather. Warnings and deadlines use a deep green panel with a gold heading. Orange-brown is kept for the urgent help link.

## Known gaps

- No Polish lawyer, clinician or autistic person has reviewed the page yet.
- No official source was found for an adult assessment route, or for which benefits can be combined.
- The care allowance of 215.84 zł comes from an official page last updated in January 2024.

## Report a mistake

[Open an issue](https://github.com/xxvazquez/expectrum_patronum/issues/new) with a source that shows the correct information. Issues are public, so leave out private details. The About page links to the same form.

## Licences

| What | Licence |
| --- | --- |
| Code | [MIT](LICENSE) |
| Text and directory | [CC BY 4.0](LICENSE-CONTENT.txt): reuse and translate it with credit to expectrumnum |
| Logo symbol and icons, [Phosphor](https://phosphoricons.com/) | [MIT](licenses/phosphor-MIT.txt) |
| Text typeface, [Atkinson Hyperlegible Next](https://github.com/googlefonts/atkinson-hyperlegible-next) | [SIL Open Font License 1.1](licenses/atkinson-OFL.txt) |
| Heading typeface, [Brygada 1918](https://fonts.google.com/specimen/Brygada+1918) | [SIL Open Font License 1.1](licenses/brygada-OFL.txt) |
| Region map, simplified from [polska-geojson](https://github.com/ppatrzyk/polska-geojson) | [MIT](licenses/polska-geojson-MIT.txt) |
| Photos from Unsplash, listed with links on the About page | [Unsplash License](https://unsplash.com/license) |
