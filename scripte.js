const texteElement = document.getElementById('texte-a-taper');
const zoneSaisie = document.getElementById('zone-saisie');
const demarrerBtn = document.getElementById('demarrer-btn');
const minuteur = document.getElementById('temps');
const resultat = document.getElementById('resultat');

let texte = texteElement.textContent.trim();
let mots = texte.split(/\s+/);
let tempsRestant = 60;
let timer = null;
let chronoLance = false;

// Affichage du texte mot par mot (span)
function afficherTexteColorie() {
    texteElement.innerHTML = mots.map((mot, i) => `<span id="mot-${i}">${mot}</span>`).join(' ');
}
afficherTexteColorie();

function demarrerChrono() {
    if (chronoLance) return;
    chronoLance = true;
    timer = setInterval(() => {
        tempsRestant--;
        minuteur.textContent = tempsRestant;
        if (tempsRestant <= 0) {
            clearInterval(timer);
            zoneSaisie.disabled = true;
            afficherResultat();
        }
    }, 1000);
}

function afficherResultat() {
    // Compte les mots correctement tapés
    const saisie = zoneSaisie.value.trim().split(/\s+/);
    let corrects = 0;
    for (let i = 0; i < saisie.length; i++) {
        if (saisie[i] === mots[i]) corrects++;
        else break;
    }
    const vpm = Math.round((corrects / 60) * 60); // mots/minute sur 60s
    resultat.textContent = `Vitesse : ${corrects} mot(s) correct(s) en 60s`;
}

// Colorie les mots tapés correctement
zoneSaisie.addEventListener('input', () => {
    if (!chronoLance && zoneSaisie.value.length > 0) {
        demarrerChrono();
    }
    const saisie = zoneSaisie.value.trim().split(/\s+/);
    mots.forEach((mot, i) => {
        const span = document.getElementById(`mot-${i}`);
        if (saisie[i] === undefined) {
            span.style.background = '';
        } else if (saisie[i] === mot) {
            span.style.background = '#b2f2bb'; // vert clair
        } else {
            span.style.background = '';
        }
    });
});

demarrerBtn.addEventListener('click', () => {
    // Réinitialise tout
    zoneSaisie.value = '';
    chronoLance = false;
    tempsRestant = 60;
    minuteur.textContent = tempsRestant;
    resultat.textContent = '';
    zoneSaisie.disabled = false;
    zoneSaisie.focus();
    afficherTexteColorie();
    if (timer) clearInterval(timer);
});
// ...existing