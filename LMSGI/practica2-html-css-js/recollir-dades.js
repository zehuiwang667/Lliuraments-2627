// Llegim les dades que hi ha a l'adreça de la pàgina
const parametres = new URLSearchParams(window.location.search);

// Agafem el nom i el correu
const nom = parametres.get("nom");
const correu = parametres.get("correu");

// Mostrem les dades a la pàgina
document.getElementById("nom").textContent = nom;
document.getElementById("correu").textContent = correu;
