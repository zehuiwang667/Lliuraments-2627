// ============================================================
// Camp de proves JavaScript - interactivitat.js
// Aquest fitxer es carrega al final del <body>, així que
// quan s'executa tots els elements HTML ja existeixen.
// ============================================================

// ---------- 1. SELECCIÓ D'ELEMENTS ----------
// getElementById busca UN element pel seu id
const tarja1 = document.getElementById("tarja-1");
const tarja3 = document.getElementById("tarja-3");

// Dins de la tarja 1 agafem el títol (h3) i el paràgraf (p)
const titolTarja1 = tarja1.querySelector("h3");
const textTarja1 = tarja1.querySelector("p");

// querySelectorAll retorna TOTES les targes (classe .tarja)
const totesLesTarges = document.querySelectorAll(".tarja");

// Botons
const btnText = document.getElementById("btn-text");
const btnClasse = document.getElementById("btn-classe");
const btnOcultar = document.getElementById("btn-ocultar");
const btnReset = document.getElementById("btn-reset");
const btnAlerta = document.getElementById("btn-alerta");

// ---------- 2. GUARDAR L'ESTAT INICIAL ----------
// Ens guardem els textos originals per poder restaurar-los després
const titolOriginal = titolTarja1.textContent;
const textOriginal = textTarja1.textContent;

// ---------- 3. FUNCIONS ----------

// Botó 1: canvia el títol i el paràgraf de la tarja 1
function canviarText() {
  titolTarja1.textContent = "Tarja 1 modificada";
  textTarja1.textContent = "Aquest text l'ha canviat JavaScript!";
}

// Botó 2: afegeix la classe "destacada" a totes les targes
function canviarClasse() {
  totesLesTarges.forEach(function (tarja) {
    tarja.classList.add("destacada");
  });
}

// Botó 3: amaga o mostra la tarja 3
// toggle = si té la classe la treu, si no la té la posa
function ocultarMostrar() {
  tarja3.classList.toggle("ocult");
}

// Botó 4: deixa tot com estava al principi
function restaurar() {
  // Textos originals de la tarja 1
  titolTarja1.textContent = titolOriginal;
  textTarja1.textContent = textOriginal;

  // Treure les classes afegides a totes les targes
  totesLesTarges.forEach(function (tarja) {
    tarja.classList.remove("destacada");
    tarja.classList.remove("ocult");
  });
}

// Botó 5: mostra un missatge d'alerta
function mostrarAlerta() {
  alert("Hola! Això és una alerta llançada des de JavaScript.");
}

// ---------- 4. ESCOLTADORS D'ESDEVENIMENTS ----------
// addEventListener("click", funció) = "quan facin clic, executa això"
btnText.addEventListener("click", canviarText);
btnClasse.addEventListener("click", canviarClasse);
btnOcultar.addEventListener("click", ocultarMostrar);
btnReset.addEventListener("click", restaurar);
btnAlerta.addEventListener("click", mostrarAlerta);
