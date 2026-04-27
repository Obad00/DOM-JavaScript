// ─────────────────────────────────────────
//  BLOC 3 — Modifier le contenu et le style
//  9h45 – 10h20
// ─────────────────────────────────────────

let titre   = document.querySelector("h1");
let btnModifier = document.getElementById("btn-modifier");
let btnToggle   = document.getElementById("btn-toggle");

// .textContent — modifier le texte de l'élément
btnModifier.addEventListener("click", () => {
  titre.textContent = "Nouveau titre";

  // .style — modifier le CSS directement (camelCase obligatoire)
  // En CSS : font-size / En JS : fontSize
  titre.style.color    = "red";
  titre.style.fontSize = "32px";

  // classList.add — ajouter une classe CSS
  titre.classList.add("actif");
});

// classList.toggle — ajoute si absente, retire si présente
btnToggle.addEventListener("click", () => {
  titre.classList.toggle("actif");
  console.log("Classes actuelles :", titre.className);
});
