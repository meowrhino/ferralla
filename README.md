# Ferralla · estudi de disseny

Web d'estudi que reprodueix la **manera de fer** de casamontjuic.com (no el contingut ni la marca) amb un concepte inventat: un taller de reparació comunitari.

HTML, CSS i JS sense dependències ni pas de build. Es publica tal qual a Cloudflare Pages o GitHub Pages.

## Què s'ha agafat de Casa Montjuïc i com s'ha resolt aquí

| A Casa Montjuïc | Aquí |
|---|---|
| WordPress + tema propi | `data/agenda.js`: un sol fitxer que el client edita |
| Swup (transicions sense recàrrega) | `assets/js/router.js`, ~110 línies, mateixa idea: fetch + canvi de `#swup` + `pushState` + precàrrega en passar el ratolí |
| GSAP + CustomEase | transicions CSS amb una sola corba (`--ease`) i retards escalonats (`--d`) |
| Swiper (slider de la home) | slider propi a `app.js` (fletxes, teclat, lliscar, autoplay amb barra de progrés) |
| Bandes de color + línies primes | `.band` + `.c-oxid`, `.c-blau`… cada banda tria el seu esquema |
| Text dins de caixes, una per línia | `.box` amb `box-decoration-break: clone` |
| Regle de marques (`.ticks`) | `.regle`, dos `repeating-linear-gradient` (mm i cm) |
| Textos que entren de costat | `.rw` (finestra amb `overflow:hidden`) + `.rv` (el text que es desplaça) |

Afegit propi: la **persiana** metàl·lica que baixa i puja entre pàgines (`.persiana`) i l'estat **obert/tancat** de la capçalera calculat amb l'horari.

## Estructura

```
index.html      home: slider de properes sessions
agenda.html     agenda per mesos amb filtre per cicle
sessio.html     plantilla de sessió (?id=...)
taller.html     pàgina estàtica
data/agenda.js  totes les dades
assets/css/main.css
assets/js/app.js     pinta cada pàgina
assets/js/router.js  transicions
```

Cada pàgina és un HTML complet amb el mateix `<main id="swup" data-page="...">`. El router només substitueix aquest `<main>`; la capçalera, la persiana i els scripts es queden.

## Provar-ho en local

Les transicions fan `fetch`, que no funciona obrint els fitxers amb `file://`. Amb un servidor local sí:

```
npx serve .      # o: python3 -m http.server
```

Sense servidor la web també funciona, però navega amb recàrrega normal (el router en fa de pla B).

## Coses a tenir en compte

- Les pàgines es pinten amb JS a partir de `agenda.js`. Per a SEO de debò caldria generar `sessio-*.html` estàtics (un script de build o una Action) o renderitzar-ho a l'Edge.
- Fonts: Hanken Grotesk i IBM Plex Mono des de Google Fonts. Per a producció, millor servir-les des del mateix domini en `.woff2` (com fa Casa Montjuïc amb la Suisse).
- Fotos: posa `img: "img/nom.jpg"` en una sessió i la portada generada se substitueix per la foto.
