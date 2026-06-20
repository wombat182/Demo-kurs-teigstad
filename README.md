# Mestria

Et utkast til kursplattform — futuristisk, men dempet og smaksikkert. Fire sider, ren statisk HTML, ingen byggesteg.

## Sider
- `index.html` — forside (hero, disipliner, populært, verdier)
- `katalog.html` — kurskatalog med filtre, søk og sortering
- `om.html` — om oss
- `kurs.html` — kursside (ENK vs AS av Martin Teigstad Moe) med video, kursinnhold, kunnskapssjekk og notater

## Delte filer
- `styles.css` — designsystemet (farger, typografi, komponenter)
- `app.js` — kursdata + delte hjelpere

## Publiser med GitHub Pages
1. Last opp alle filene til repoet (eller `git push`) — i **roten**, ikke i en undermappe.
2. Repo → **Settings → Pages** → Source: `main` / `/root` → Save.
3. Live på `https://<bruker>.github.io/<repo>/` etter ~1 min.

`index.html` lastes automatisk som forside. Egen domene (mestria.no) kobles på
under samme Pages-innstilling → "Custom domain".

## Merk
Innhold, priser og video er plassholdere. Notater lagres lokalt i nettleseren.
Ekte video plugges inn der det er merket i `kurs.html` (Mux, eller AWS S3 → MediaConvert → CloudFront).
