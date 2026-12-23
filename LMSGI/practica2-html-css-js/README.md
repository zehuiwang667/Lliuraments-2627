# Pràctica 2: horari amb HTML, CSS i JavaScript

## Què és la pràctica?

Aquesta pràctica consisteix en crear una pàgina web amb el meu horari de classe, un formulari sencill per enviar i un botó per canviar entre el mode clar i el mode fosc.

## Què fa cada fitxer?

- `index.html`: conté el títol, l'horari, el formulari i el botó .
- `styles.css`: dona estil a la pàgina, posa els colors a l'horari i també el mode fosc.
- `recollir-dades.html`: mostra el nom i el correu que s'han escrit al formulari en una pagina nova.
- `recollir-dades.js`: recull les dades de la pàgina i les mostra.
- `script.js`: controla el botó que canvia entre el mode clar i el mode fosc.

## Com he fet la pràctica?

Primer he creat l'estructura d'HTML i després he posat el meu horari, definint les dies de la setmana, l'hora i les assignatures. He posat una classe a CSS de cada assignatura per poder donar-li un color diferent.

Després he creat un formulari demanant dos camps: nom complet i el correu electrònic. El formulari envia les dades amb el mètode GET a `recollir-dades.html`.

A la segona pàgina, el fitxer `recollir-dades.js` llegeix les dades recollides amb `URLSearchParams` i les mostra amb `textContent`.

Finalment, he afegit un botó amb jQuery per poder cambiar el tema entre fosc o clar. Al fer click en el botò cambia la classe a "oscuro".

## Problemes

En el moment de fer l'horari i havien assignatures que només duraven 1 hora en cop de 2 hores (per exemple IPO al dimecres només hi ha de 12:30 fins a 13:30, hi ha un forat a 13:30 fins a 14:30 que no hi ha classe, i no se com indicar de forma intuitiva visualment de que a 13:30 fins a 14:30 no hi ha classe.)

## Captures

![Mode clar](LMSGI/practica2-html-css-js/img/mode-fosc.png).

![Mode fosc](LMSGI/practica2-html-css-js/img/mode-fosc.png).

![Dades recollides](LMSGI/practica2-html-css-js/img/dades-recollides.png).
