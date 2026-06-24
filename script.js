// Greeting
function greet(name) {
    return `Hello, ${name}!`;
}

const userName = "Djibril";
const message = greet(userName);

console.log(message);

const messageEl = document.getElementById("message");
if (messageEl) {
    messageEl.textContent = message;
}

// Input utilisateur
let visitorName = prompt("What's your name?");
console.log(visitorName);

let isCoolWithIt = confirm("Are you ok with it?");
console.log(isCoolWithIt);

// Decode color
function decodeColor(code) {
    const colors = {
        1: "Red",
        2: "Yellow",
        3: "Green"
    };

    console.log(colors[code] || "Unknown code");
}

decodeColor(1);
decodeColor(2);
decodeColor(3);
decodeColor(9);

// Calcul IMC
function calculerIMC() {

    let poids = parseFloat(document.getElementById("poids").value);
    let taille = parseFloat(document.getElementById("taille").value);

    let resultat = document.getElementById("resultat");

    // Vérification
    if (!poids || !taille) {
        resultat.className = "alert alert-danger mt-4";
        resultat.innerHTML = "Veuillez saisir le poids et la taille.";
        return;
    }

    let imc = poids / (taille * taille);

    resultat.className = "alert mt-4";

    if (imc < 18.5) {
        resultat.classList.add("alert-primary"); // violet
        resultat.innerHTML =
            `<strong>IMC : ${imc.toFixed(2)}</strong><br>
            Insuffisance pondérale`;
    }
    else if (imc < 25) {
        resultat.classList.add("alert-info"); // bleu
        resultat.innerHTML =
            `<strong>IMC : ${imc.toFixed(2)}</strong><br>
            Corpulence normale`;
    }
    else if (imc < 30) {
        resultat.classList.add("alert-secondary"); // gris
        resultat.innerHTML =
            `<strong>IMC : ${imc.toFixed(2)}</strong><br>
            Surpoids`;
    }
    else {
        resultat.classList.add("alert-secondary"); // gris
        resultat.innerHTML =
            `<strong>IMC : ${imc.toFixed(2)}</strong><br>
            Obésité`;
    }
}

// Mot de passe
let password;

do {
    password = prompt("Enter the password:");
} while (password !== "1234");

console.log("Access granted!");