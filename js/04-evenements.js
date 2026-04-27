// ─────────────────────────────────────────
//  BLOC 4 — Les événements
//  10h20 – 10h50
// ─────────────────────────────────────────

let bouton = document.querySelector("#mon-btn");

// Forme classique avec function()
bouton.addEventListener("click", function() {
  console.log("Cliqué !");
});

// Forme moderne avec arrow function + objet event
bouton.addEventListener("click", (event) => {
  console.log("event.target :", event.target);
  console.log("event.type   :", event.type);
});

// Bonus — événement "input" en temps réel
let champ = document.getElementById("champ-texte");
let resultat = document.getElementById("resultat");

champ.addEventListener("input", (event) => {
  resultat.textContent = "Tu écris : " + event.target.value;
});
