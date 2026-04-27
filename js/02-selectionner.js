// ─────────────────────────────────────────
//  BLOC 2 — Sélectionner des éléments
// ─────────────────────────────────────────

// getElementById — cible un id unique
let intro = document.getElementById("intro");
console.log("getElementById :", intro);

// querySelector — retourne le PREMIER élément trouvé
let premier = document.querySelector(".ligne");
console.log("querySelector (premier) :", premier);

// querySelectorAll — retourne TOUS les éléments correspondants
let lignes = document.querySelectorAll(".ligne");
console.log("querySelectorAll :", lignes);
console.log("Nombre d'éléments .ligne :", lignes.length); // 2

// Parcourir la NodeList avec for...of (comme un tableau)
for (let el of lignes) {
  console.log("→", el.textContent);
}
