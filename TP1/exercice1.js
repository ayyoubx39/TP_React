// 1. Déclaration des variables
let nombre = 10;
let texte = "Bonjour";
let booleen = true;
let tableau = [1, 2, 3, 4, 5];

let personne = {
    nom: "Ayyoub",
    age: 29,
    ville: "Rabat"
};

// 2. Affichage des variables
console.log("Nombre :", nombre);
console.log("Texte :", texte);
console.log("Booléen :", booleen);
console.log("Tableau :", tableau);
console.log("Personne :", personne);

// 3. Modification des variables
texte = "Bonsoir";
tableau[0] = 10;
personne.metier = "Designer";

// 4. Concaténation et opérateurs
let message = "Il fait beau à " + personne.ville;
let longueur = texte.length > 5;

// 5. Affichage final
console.log("Nouveau texte :", texte);
console.log("Nouveau tableau :", tableau);
console.log("Nouvelle personne :", personne);
console.log("Message :", message);
console.log("Longueur supérieure à 5 :", longueur);
