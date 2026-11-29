const annee = 2026;

const compteARebours = document.getElementById("compte-a-rebours");
const dateCible = new Date(annee, 11, 1);

const mettreAJour = function () {
  const instant = new Date();
  const difference = dateCible - instant;
  const joursRestants = Math.floor(difference / (1000 * 60 * 60 * 24));
  const heuresRestantes = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutesRestantes = Math.floor((difference / (1000 * 60)) % 60);
  const secondesRestantes = Math.floor((difference / 1000) % 60);
  if (dateCible > instant) {
    compteARebours.textContent =
      "C'est décembre dans " +
      joursRestants +
      " jours, " +
      heuresRestantes +
      " heures, " +
      minutesRestantes +
      " minutes et " +
      secondesRestantes +
      " secondes !";
  } else {
    compteARebours.textContent = "C'est décembre !";
  }
};
mettreAJour();
setInterval(mettreAJour, 1000);
const respiration = document.querySelector("#respire span");
let inspire = true;
const systemeRespiration = function () {
  respiration.style.opacity = 0;
  setTimeout(function () {
    if (respiration) {
      respiration.textContent = inspire ? "Inspire..." : "Expire...";
      inspire = !inspire;
    }
    respiration.style.opacity = 1;
  }, 500);
};
systemeRespiration();
setInterval(systemeRespiration, 4000);
const calendrier = document.getElementById("calendrier");
const messageFinal = document.getElementById("messageFinal");
const maintenant = new Date();
const noel = new Date(annee, 11, 25);
const afterNoel = new Date(annee + 1, 0, 1);

// Pour le message de Noël

const dateDuJour = new Date(
  maintenant.getFullYear(),
  maintenant.getMonth(),
  maintenant.getDate(),
);
const modal = document.getElementById("modal");
const texteMessage = document.getElementById("texte-message");
const boutonFermer = document.getElementById("fermer");

const messages = [
  "Chère Erika, j'ai préparé pour toi 24 petits mots, un par jour jusqu'à Noël. Pas pour te dire quoi faire, seulement pour te rappeler que je pense à toi et que tu n'es pas seule. Ouvre-les à ton rythme. 💙 — Fierla",

  "Tu as le droit de ne pas aller bien tous les jours. Être forte ne veut pas dire ne jamais fléchir. Aujourd'hui, si c'est lourd, fais simplement ce qui est nécessaire et pardonne-toi le reste.",

  "Ce que tu traverses compte, même si personne ne le voit. Je ne sais pas tout, mais je sais que tu fais de ton mieux, et je trouve cela admirable.",

  "Respire. Trois grandes inspirations, lentes, là, maintenant. Cela paraît petit, mais c'est souvent le début d'un jour plus léger.",

  "Tu n'as pas à tout porter seule. Si quelque chose te pèse, dis-le à quelqu'un aujourd'hui, à moi si tu veux. Demander du soutien, c'est une force, pas une faiblesse.",

  "Tu as déjà surmonté des jours que tu croyais impossibles. Souviens-toi d'un moment difficile que tu as traversé : cette même force est toujours en toi.",

  "Le repos n'est pas une perte de temps. Offre-toi aujourd'hui une vraie pause, sans culpabilité : un thé, une marche, un moment sans écran.",

  "Ne te compare pas. Chacun avance avec ses propres batailles, que tu ne vois pas toujours. Ton rythme est le bon pour ton chemin.",

  "Note trois choses qui ont été bien dans ta semaine, même toutes petites. Les petites lumières comptent quand la journée est grise.",

  "Tu mérites la même douceur que celle que tu donnes aux autres. Aujourd'hui, parle-toi comme tu parlerais à une amie que tu aimes.",

  "Les mauvais jours ne durent pas, même quand ils semblent interminables. Celui-ci passera, doucement, comme les autres.",

  "Tu as le droit de dire non. Protéger ton énergie n'est pas égoïste, c'est nécessaire. Quelle chose peux-tu refuser aujourd'hui ?",

  "Tu es plus courageuse que tu ne le crois. Le courage, ce n'est pas l'absence de peur : c'est avancer d'un petit pas malgré elle. Quel est le tien aujourd'hui ?",

  "Il y a des gens qui sourient en pensant à toi, et tu ne le sais peut-être pas. Ta présence fait du bien. Souviens-toi-en quand le doute revient.",

  "Écris ou appelle quelqu'un qui te fait du bien, même cinq minutes. Le soutien se nourrit de petits liens.",

  "Aujourd'hui, ne cherche pas à tout régler. Choisis une seule chose, la plus importante, et fais-la. Le reste peut attendre demain.",

  "Tes rêves ne sont pas trop grands. Écris celui que tu gardes pour toi, puis le plus petit pas qui pourrait le rapprocher.",

  "Tes erreurs ne te définissent pas. Elles montrent que tu essaies, et c'est ce qui compte. Pardonne-toi une chose aujourd'hui.",

  "Ce que tu ressens est légitime. Pas besoin de justifier ta fatigue, ta tristesse ou tes doutes. Laisse-toi simplement les ressentir, sans te juger.",

  "Bouge un peu aujourd'hui : une courte marche, quelques étirements, de la musique. Le corps aide l'esprit à respirer.",

  "Il y a de la beauté dans ta façon d'être, imperfections comprises. Les personnes qui t'aiment ne t'aiment pas malgré elles, mais avec elles.",

  "Dans quelques jours, c'est Noël. Pense à ce que tu voudrais te souhaiter pour l'année qui vient, et écris-le en une phrase. Garde-la précieusement.",

  "Tu avances, même quand tu as l'impression de faire du sur-place. Relis les messages des jours précédents : lequel t'a le plus touchée ? Garde-le près de toi.",

  "Demain, c'est Noël. Depuis 24 jours, je te répète la même chose de mille façons : tu comptes, tu es soutenue, tu n'es pas seule. Joyeux Noël, Aya Erika. 🎄 Je suis là. — Fierla",
];

for (let i = 1; i <= 24; i++) {
  const caseJour = document.createElement("div");

  caseJour.className = "caseJour";
  caseJour.textContent = i;
  calendrier.appendChild(caseJour);

  let dateCase = new Date(annee, 11, i);
  let estOuverte = maintenant >= dateCase;

  if (!estOuverte) {
    caseJour.classList.add("verrouillage");
  }
  caseJour.addEventListener("click", function () {
    let message;
    if (estOuverte) {
      message = messages[i - 1] || "Un message t'attend, reviens bientôt.";
    } else {
      message =
        "Pas encore, Erika 💙\nCe petit mot t'attend, il sera là à sa date.";
    }

    texteMessage.textContent = message;
    modal.classList.add("visible");
  });
}
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.classList.remove("visible");
  }
});
boutonFermer.addEventListener("click", function () {
  modal.classList.remove("visible");
});
if (dateDuJour.getTime() === noel.getTime()) {
  messageFinal.textContent =
    "Joyeux Noël, Erika 🎄\n\nAujourd'hui, il n'y a rien à ouvrir, seulement à recevoir : ces 24 jours, c'était ma façon de te dire que tu comptes.\n\nTu n'es pas seule, ni aujourd'hui ni les autres jours. Je t'embrasse.\n\n— Fierla";
} else if (dateDuJour > noel && dateDuJour < afterNoel) {
  messageFinal.textContent =
    "Noël est passé, mais les petits mots, eux, restent.\n\nToutes les cases sont ouvertes : reviens relire celui dont tu as besoin, aussi souvent que tu veux. 💙";
} else if (dateDuJour >= afterNoel) {
  messageFinal.textContent =
    "Une nouvelle année commence, Erika.\n\nJe te la souhaite douce, courageuse et pleine de belles surprises. Quoi qu'elle apporte, je serai là.\n\nBonne année ! 🎉\n\n— Fierla";
} else {
  messageFinal.textContent = "C'est bientôt Noël ! 🎅";
}
