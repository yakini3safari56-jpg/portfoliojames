//commentaire à recevoir sur mon mail

document.getElementById("contactmoi").addEventListener("submit", function(event) {
  event.preventDefault(); // Empêche le rechargement

  // Simule l'envoi via mailto
  const nom = document.getElementById("nom").value;
  const prenom = document.getElementById("prenom").value;
  const sujet = document.getElementById("sujet").value;
  const commentaire = document.getElementById("commentaire").value;

  // Créer le lien mailto dynamiquement
  const email = "yakini3safari56@gmail.com";
  const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(sujet)}&body=
  Nom: ${nom}%0APrenom: ${prenom}%0ACommentaire: ${commentaire}`;

  window.location.href = mailtoLink;

  // Afficher la notification
  const notification = document.getElementById("confirmer");
  notification.style.display = "block";

  // Masquer après 5 secondes
  setTimeout(() => {
    notification.style.display = "none";
  }, 5000);
});

//correction gramaticale et orthogrape

async function corrigerTexte(texte) {
  const response = await fetch("https://api.languagetool.org/v2/check", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      text: texte,
      language: "fr"
    })
  });

  const result = await response.json();
  console.log(result);
}