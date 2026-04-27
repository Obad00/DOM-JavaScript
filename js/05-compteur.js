// ─────────────────────────────────────────
//  PROJET FINAL — Compteur interactif
//  10h50 – 11h00
// ─────────────────────────────────────────

let count     = 0;
let affichage = document.getElementById("compteur");

document.getElementById("btn-plus").addEventListener("click", () => {
  count++;
  affichage.textContent = count;

  // Bonus : rouge si count dépasse 10
  if (count > 10) {
    affichage.classList.add("depasse");
  }
});

document.getElementById("btn-reset").addEventListener("click", () => {
  count = 0;
  affichage.textContent = count;

  // Bonus : retirer le rouge au reset
  affichage.classList.remove("depasse");
});
