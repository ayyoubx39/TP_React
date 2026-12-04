// 1. Afficher les nombres de 1 à 5
console.log("Boucle for :");

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// 2. Afficher les nombres pairs de 2 à 10
console.log("Boucle while :");

let j = 2;

while (j <= 10) {
    console.log(j);
    j += 2;
}

// 3. Parcourir un tableau
console.log("Parcourir le tableau :");

let nombres = [10, 20, 30, 40, 50];

for (let i = 0; i < nombres.length; i++) {
    console.log(nombres[i]);
}

// 4. Rechercher un nombre
let recherche = 30;
let trouve = false;

for (let i = 0; i < nombres.length; i++) {
    if (nombres[i] === recherche) {
        trouve = true;
        break;
    }
}

if (trouve) {
    console.log("Nombre trouvé");
} else {
    console.log("Nombre non trouvé");
}