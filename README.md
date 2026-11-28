# Ferralla v3 · estudi de disseny

Tercera versió de [Ferralla](https://github.com/meowrhino/ferralla): el mateix taller de reparació inventat, amb una altra manera de fer. Aquesta pren com a referència el sistema de salavol.com: el sistema, no el contingut ni la marca.

HTML, CSS i JS vanilla en una sola pàgina. Sense llibreries ni pas de build.

## El sistema

- **Tres columnes de color a tota l'alçada**, cadascuna amb el seu scroll: el taller, l'agenda i els manuals.
- **A primer cop d'ull només hi ha camps de color.** El text apareix en passar el ratolí per sobre d'una columna (o en entrar-hi amb el teclat). En pantalles tàctils es veu sempre.
- **L'agenda va per blocs de mes**, cada mes d'un color. Cada fila té dues columnes: dia, data i preu a l'esquerra, títol a la dreta, tot en majúscules. En passar per sobre d'una fila, es torna blanca.
- **Els colors són materials del taller:** coure, llautó, galvanitzat, grafit, fusta, kraft, verd de màquina i blau de granota (`--coure`, `--llauto`…).
- **Logo fix en una el·lipse** a la frontera entre l'agenda i els manuals.
- **Les sessions s'obren en un panell blanc** que entra per la dreta i cobreix dues terceres parts: capçalera negra, portada, fitxa, "Compartir" i la barra de reserva del color del mes.
- **Els manuals entren per l'esquerra**, amb la llista de fitxes al costat.
- **Entrada:** la primera vegada de cada visita, les columnes cauen com persianes.

| A salavol.com | Aquí |
|---|---|
| WordPress + WooCommerce + Tickera + React (bundle de ~360 KB) | `assets/js/main.js`, ~300 línies |
| Columnes Nosaltres · Agenda · Lectures | Taller · Agenda · Manuals |
| `/agenda/slug` amb `pushState` | `?sessio=…` i `?manual=…`, perquè GitHub Pages no té reescriptures |
| Favorit (comercial) | Schibsted Grotesk |

## L'adreça és l'estat

`?sessio=bicis-punxades` obre aquella sessió i `?manual=clavilla` aquell manual. Els enllaços es poden compartir, i el botó enrere del navegador (o la tecla Esc) tanca el panell.

## Mòbil

Les columnes s'apilen com un acordió: l'agenda comença oberta i el taller i els manuals plegats.

## Provar-ho en local

```
npx serve .      # o: python3 -m http.server
```
