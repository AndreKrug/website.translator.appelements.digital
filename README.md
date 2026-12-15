# LLM-Translator – Produktseite

Quellcode der Produktseite [translator.appelements.digital](https://translator.appelements.digital) für den LLM-Translator, einen Open-Source KI-Übersetzer für macOS und Windows.

Gebaut mit Next.js (statischer Export), React, Tailwind CSS und next-intl (Deutsch und Englisch).

## Entwicklung

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # statischer Export nach out/
pnpm lint     # Biome
```

## Deployment

Den Inhalt von `out/` zu Hostinger hochladen. `public/.htaccess` wird mitkopiert und setzt die 404-Seite, die Weiterleitungen (`www`, `/privacy-policy/`) und die Security-Header.

## Wichtige Dateien

| Datei | Inhalt |
| --- | --- |
| `src/config.ts` | Name, URL, Meta-Description, Keywords, Version, Download-Links, Social-Links, Screenshots |
| `src/messages/de.json`, `en.json` | Alle Texte der Seite |
| `src/app/terms-of-service/terms.*.md` | Nutzungsbedingungen |
| `src/components/Footer/links.ts` | Footer-Links (Datenschutz, Impressum und Kontakt auf appelements.digital) |
| `src/app/sitemap.ts`, `robots.ts` | Sitemap und robots.txt |

Datenschutz, Impressum und Kontakt liegen auf [appelements.digital](https://appelements.digital).

## Herkunft

Basiert auf dem Template [app-landing](https://github.com/bohd4nx/app-landing) von Bohdan, lizenziert unter MIT (siehe `LICENSE`).
