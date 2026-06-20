# Mestria

Et utkast til kursplattform — forside + læringsside med video, notater og kunnskapssjekk.
Ren statisk HTML, ingen byggesteg.

## Filer
- `index.html` — forsiden (katalog, disipliner, søk)
- `kurs.html` — læringssiden (video, notater, quiz, kursoversikt)

## Publiser med GitHub Pages
1. Last opp filene til repoet (eller `git push`).
2. Repo → **Settings → Pages** → Source: `main` / `/root` → Save.
3. Live på `https://<bruker>.github.io/<repo>/` etter ~1 min.

`index.html` lastes automatisk som forside. Egen domene (mestria.no) kobles på
under samme Pages-innstilling → "Custom domain".

## Merk
Innhold, priser og video er plassholdere. Notater lagres lokalt i nettleseren.
Ekte video plugges inn der det er merket i `kurs.html` (Mux, eller AWS S3 → MediaConvert → CloudFront).
