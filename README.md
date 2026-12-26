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
| `assets/css/` | Shared styles: `tokens`, `base`, `layout`, `components`, `home` |
| `assets/js/` | Shared scripts: search, navigation, step finder, directory filters, dot chart |
| `assets/fonts/`, `assets/img/` | Typeface, logo and photo |
| `licenses/` | Licences of third-party assets |

## Update the content

- **Text, amounts and sources:** edit `poland/index.html`, and update the date under "About this page" and in the table above.
- **Directory entries and next steps:** edit `poland/data.js`.
- **Search:** it reads the page and the directory, so new sections and entries appear by themselves. A new section needs an `id` on its block and a link under "On this page". Extra search words for a topic go in its `data-search`.
- **Colours, spacing and type sizes:** edit `assets/css/tokens.css`. Orange-brown is kept for warnings and deadlines.

## Known gaps

- No Polish lawyer, clinician or autistic person has reviewed the page yet.
- No official source was found for an adult assessment route, or for which benefits can be combined.
- The care allowance of 215.84 zł comes from an official page last updated in January 2024.

## Licences

| What | Licence |
| --- | --- |
| Code | [MIT](LICENSE) |
| Text and directory | [CC BY 4.0](LICENSE-CONTENT.txt): reuse and translate it with credit to expectrumnum |
| Logo symbol and icons, [Phosphor](https://phosphoricons.com/) | [MIT](licenses/phosphor-MIT.txt) |
| Typeface, [Figtree](https://github.com/erikdkennedy/figtree) | [SIL Open Font License 1.1](licenses/figtree-OFL.txt) |
| Photo, [Krzysztof Kowalik on Unsplash](https://unsplash.com/photos/person-holding-child-walking-on-pathway-Cc1RmGnf20E) | [Unsplash License](https://unsplash.com/license) |
