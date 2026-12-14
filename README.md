# Ferramenta CEB · sito web

Sito statico di una pagina per Ferramenta CEB di Bonacina Michele, Corso Europa 45, Calolziocorte (LC).
Nessun build, nessuna dipendenza: i file in `public/` sono il sito.

## Struttura

```
public/
  index.html        contenuto e struttura della pagina
  404.html          pagina "non trovata"
  privacy.html      informativa privacy e cookie
  css/style.css     tutti gli stili
  js/main.js        stato aperto/chiuso, modulo contatti, mappa dopo il clic
  js/privacy.js     ritiro del consenso alla mappa
  assets/           foto del negozio (.webp)
  fonts/            font Archivo, servito in locale
  favicon.svg
  robots.txt
  _headers          header di cache e sicurezza (Netlify, Cloudflare Pages)
netlify.toml        dice a Netlify di pubblicare la cartella public/
```

## Vederlo in locale

Apri `public/index.html` nel browser, oppure:

```bash
cd public && python3 -m http.server 8000
```

e vai su http://localhost:8000

## Pubblicarlo

**Netlify (il più semplice)**
- Trascina la cartella `public` su https://app.netlify.com/drop, oppure
- collega questo repository: `netlify.toml` imposta già la cartella da pubblicare.

**Cloudflare Pages**
- Collega il repository, framework "None", comando di build vuoto, cartella di output `public`.

**Qualsiasi hosting (Aruba, Register, ecc.)**
- Carica via FTP il contenuto di `public/` nella cartella principale del sito.

Poi collega il dominio (es. ferramentaceb.it) dal pannello dell'hosting.

## Da sapere prima di andare online

- **Privacy e cookie:** `privacy.html` contiene l'informativa. La mappa di Google Maps si carica solo
  dopo il clic su "Mostra la mappa" (scelta ricordata nel browser, ritirabile dalla pagina privacy),
  quindi non serve un banner cookie. Il font è servito in locale. Se aggiungi statistiche o altri
  servizi esterni, aggiorna l'informativa. Il testo è una base: fallo verificare a un consulente.
- **Modulo contatti:** non usa un server; apre il programma di posta del cliente con il testo pronto,
  indirizzato a cebdibonacina@gmail.com.
- **Orari:** si modificano in `public/index.html` (tabelle) e in `public/js/main.js` (variabile `SLOTS`, minuti dalla mezzanotte).
