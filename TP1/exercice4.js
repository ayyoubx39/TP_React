// 1. Fonction classique
function ajouter(a, b) {
    return a + b;
}

// 2. Appel de la fonction
console.log(ajouter(5, 3));

// 3. Fonction avec un paramètre par défaut
function saluer(nom, message = "Bonjour") {
    console.log(message + ", " + nom);
}

// 4. Appel de la fonction
saluer("Alice");
saluer("Bob", "Salut");

// 5. Fonctions fléchées
const ajouterFlechee = (a, b) => a + b;

const saluerFlechee = (nom, message = "Bonjour") => {
    console.log(message + ", " + nom);
};

console.log(ajouterFlechee(5, 3));

saluerFlechee("Alice");
saluerFlechee("Bob", "Salut");