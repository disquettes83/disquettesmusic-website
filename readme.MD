Progetto di sito personale

[Live DEMO](https://disquettesmusic.netlify.app)

## Struttura

- `index.html`, `collaborate.html`, `music.html`, `evening-news.html` — pagine statiche (nessun build step)
- `common/style.css` — foglio di stile condiviso
- `common/epk.css` — stili aggiuntivi per l'EPK (`evening-news.html`)
- `common/main.js` — script condiviso (menu mobile, navigazione fissa, recensioni, animazioni)
- `netlify.toml` — header di sicurezza (CSP inclusa) applicati da Netlify
- `robots.txt`, `sitemap.xml` — SEO

## Note

- Header, footer e sezione contatti sono duplicati in ogni pagina: se modifichi un link, aggiornalo in tutte le pagine.
- La soglia di scroll per la navigazione fissa si imposta con `data-sticky-offset` sull'elemento `<header>`.
- Le immagini pubblicate sono versioni ottimizzate (JPG, dimensioni web): gli originali pesanti (`evening-news.png`, `covers/circle.jpg`, ecc.) restano come master ma non sono usati dalle pagine.
- Se aggiungi un nuovo embed (es. SoundCloud, Bandcamp) devi aggiungerne il dominio a `frame-src` nella Content-Security-Policy in `netlify.toml`, altrimenti il browser lo blocca.
