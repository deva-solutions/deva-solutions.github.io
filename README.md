# DEVA — sito

Sito vetrina di DEVA, in italiano (`/`) e inglese (`/en/`), pubblicato su
**https://deva-solutions.github.io/**.

Fatto con [Astro](https://astro.build): sito statico, nessun cookie, nessun servizio esterno.

## Modificare i testi

Tutti i testi sono in due file, uno per lingua, con la stessa struttura:

- `src/i18n/it.ts` — italiano
- `src/i18n/en.ts` — inglese

Se aggiungi o togli un elemento in una lingua, fallo anche nell'altra: i test lo controllano.

**LinkedIn del team:** in `team.members` aggiungi `linkedin: 'https://www.linkedin.com/in/...'`
alla persona (in entrambi i file). Se il campo manca, il link non compare.

**Email:** `EMAIL` in `src/i18n/index.ts`.

## Regole sui contenuti (controllate dai test)

- Non citare UnivPM né altri enti come partner o fonte dei risultati.
- Non nominare il fornitore del modello di IA.
- Il logo è "DEVA", mai "DEVA.".
- Niente segnaposto tra parentesi quadre o "TBD"; niente "certificato/certified".

## Lavorare in locale

Serve Node.js 22 o più recente.

```bash
npm install
npm run dev      # anteprima su http://localhost:4321
npm test         # build + controlli
npm run build    # sito finale in dist/
npm run og       # rigenera public/og.png (immagine per le anteprime dei link)
```

## Pubblicazione

Ogni push su `main` lancia i test e, se passano, pubblica il sito (`.github/workflows/deploy.yml`).

Da fare una volta sola, con un account amministratore dell'organizzazione:

1. Crea il repository `deva-solutions/deva-solutions.github.io` e fai push di questo progetto su `main`.
2. Nel repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

### Dominio personalizzato (in futuro)

1. Crea `public/CNAME` con il dominio (es. `deva.it`).
2. In `astro.config.mjs` cambia `site` con `https://deva.it`.
3. Configura il DNS come indicato in Settings → Pages.
