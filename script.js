// 1. Ki t'cliki 3la "Commander": n-sajjlou isem w soum el produit w n-hezzou l-commande.html
function ouvrirCommande(nom, prix) {
  localStorage.setItem("produit", nom + " - " + prix + " €");
  window.location.href = "commande.html";
}

// 2. F-commande.html: n-jibouh w n-affichihou direct
let info = document.getElementById("info-produit");
if (info) {
  info.innerText = localStorage.getItem("produit");
}
// 3. Test 3la les champs mta3 l'formulaire
function validerCommande() {
  let nom = document.getElementById("nom").value;
  let prenom = document.getElementById("prenom").value;
  let tel = document.getElementById("tel").value;
  let adresse = document.getElementById("adresse").value;
  let qte = document.getElementById("qte").value;

  if (nom == "" || nom.length < 2) {
    alert("Veuillez saisir votre nom (au moins 2 lettres) !");
    return false;
  }

  if (prenom == "" || prenom.length < 2) {
    alert("Veuillez saisir votre prénom (au moins 2 lettres) !");
    return false;
  }

  if (tel == "" || tel.length != 8 || isNaN(tel)) {
    alert("Numéro de téléphone invalide (8 chiffres obligatoires) !");
    return false;
  }

  if (adresse == "" || adresse.length < 5) {
    alert("Veuillez saisir une adresse valide !");
    return false;
  }

  if (qte == "" || qte < 1 || isNaN(qte)) {
    alert("Quantité invalide (minimum 1) !");
    return false;
  }

  alert("Commande validée avec succès !");
  document.getElementById("form-client").reset();
  return false;
}
