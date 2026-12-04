// Question 1 : Fonction classique
function multiplier(a, b) {
    return a * b;
}

console.log(multiplier(4, 5));

// Question 2 : Fonction anonyme
const multiplier2 = function(a, b) {
    return a * b;
};

console.log(multiplier2(4, 5));

// Question 3 : Objet calculatrice
const calculatrice = {
    marque: "Casio",

    addition: function(a, b) {
        return a + b;
    },

    soustraction(a, b) {
        return a - b;
    },

    division(a, b) {
        if (b === 0) {
            return "Division par zéro impossible";
        }
        return a / b;
    }
};

// Question 4 : Affichage des résultats
console.log("Marque :", calculatrice.marque);
console.log("Addition :", calculatrice.addition(10, 5));
console.log("Soustraction :", calculatrice.soustraction(10, 5));
console.log("Division :", calculatrice.division(10, 5));
console.log(calculatrice.division(10, 0));

// Question 5 : Fonction bonjour
const bonjour = function() {
    return "Bonjour tout le monde";
};

console.log(bonjour());
console.log(typeof bonjour);