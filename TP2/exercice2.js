// Question 1 : Fonctions fléchées

const carre = x => x * x;
const aire = (longueur, largeur) => longueur * largeur;
const direBonjour = () => "Bonjour";

console.log("Carré :", carre(5));
console.log("Aire :", aire(4, 6));
console.log(direBonjour());


// Question 2 : Calcul de la moyenne

const moyenne = (a, b, c) => (
    (a + b + c) / 3
);

console.log("Moyenne :", moyenne(12, 15, 18));


// Question 3 : Vérification de l'âge

const estMajeur = age => {
    console.log("Vérification de l'âge...");
    return age >= 18;
};

console.log(estMajeur(20));
console.log(estMajeur(15));


// Question 4 : Fonctions fléchées

const multiplier2 = (a, b) => a * b;

const presenter = nom => "Bonjour, je suis " + nom;

console.log(multiplier2(4, 5));
console.log(presenter("Ali"));


// Question 5 : Correction des erreurs

const somme = (a, b) => a + b;
const double = x => { return x * 2; };
const salut = () => "Salut";

console.log(somme(4, 5));
console.log(double(5));
console.log(salut());


// Question 6 : Comparaison

const total = (a, b) => (
    a + b
);

console.log(somme(2, 3) === total(2, 3));