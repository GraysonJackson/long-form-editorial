# Working Notes

Three technical articles about seeded mystery logic, resumable content ingestion, and inspecting file bytes. Articles are static HTML with optional interactive examples.

[Read Working Notes](https://graysonjackson.github.io/long-form-editorial/)

```sh
npm ci
npm test
npm run build
npm run preview
```

Vite builds the static pages into `out/`, published by GitHub Pages under `/long-form-editorial/`. The articles remain readable without JavaScript. The browser enhances contents navigation, reading progress, the simplified suspect example, and a byte-inspection example.

## Reproducible fixture

`public/fixtures/` contains an original 33-byte PNG header specimen and its signature-damaged counterpart. Neither is a complete image: no pixel payload is provided. `npm test` checks their exact bytes, the known CRC-32 test vector, and the calculated IHDR checksum. The example never claims that a header restoration recovers a whole image.

## Credits

Text and examples explain Grayson Jackson's projects. Date & Deduce credits the team in its article and public release. Font files are served by Google Fonts under their distribution licenses. No generated illustration or product image is used.
