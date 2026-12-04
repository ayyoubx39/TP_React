const nombres = [12, 5, 8, 21, 3, 16, 7];

const villes = ["Rabat", "Casablanca", "Fès", "Agadir"];

const produits = [
    { nom: "Clavier", prix: 250, stock: 10 },
    { nom: "Souris", prix: 120, stock: 0 },
    { nom: "Écran", prix: 1500, stock: 4 },
    { nom: "Casque", prix: 400, stock: 7 },
    { nom: "Webcam", prix: 300, stock: 0 }
];

console.log("===== MAP =====");

// Carré de chaque nombre
const carres = nombres.map(n => n * n);
console.log("Carrés :", carres);

// Noms des produits
const noms = produits.map(p => p.nom);
console.log("Noms :", noms);

// Étiquettes des produits
const etiquettes = produits.map((p, index) =>
    `${index + 1} - ${p.nom} : ${p.prix} DH`
);

console.log("Étiquettes :", etiquettes);

// Tableau original
console.log("Tableau original :", nombres);
console.log("===== FILTER =====");

// Nombres pairs
const pairs = nombres.filter(n => n % 2 === 0);
console.log("Nombres pairs :", pairs);

// Nombres supérieurs à 10
const superieurs = nombres.filter(n => n > 10);
console.log("Supérieurs à 10 :", superieurs);

// Produits disponibles
const disponibles = produits.filter(p => p.stock > 0);
console.log("Produits disponibles :", disponibles);

// Produits dont le prix est inférieur ou égal à 300 DH
const moinsChers = produits
    .filter(p => p.prix <= 300)
    .map(p => p.nom);

console.log("Produits à 300 DH maximum :", moinsChers);
console.log("===== SORT =====");

// Villes par ordre alphabétique
console.log("Villes :", [...villes].sort());

// Nombres par ordre croissant
console.log("Croissant :", [...nombres].sort((a, b) => a - b));

// Nombres par ordre décroissant
console.log("Décroissant :", [...nombres].sort((a, b) => b - a));

// Tri sans fonction de comparaison
console.log("Tri par défaut :", [...nombres].sort());

// Produits par prix décroissant
const produitsTries = [...produits]
    .sort((a, b) => b.prix - a.prix)
    .map(p => p.nom);

console.log("Produits triés :", produitsTries);

// Villes selon la longueur du nom
console.log("Longueur des villes :",
    [...villes].sort((a, b) => a.length - b.length)
);

// Vérification du tableau original
console.log("Original :", nombres);
console.log("===== REDUCE =====");

// Somme des nombres
const somme = nombres.reduce((acc, n) => acc + n, 0);
console.log("Somme :", somme);

// Plus grand nombre
const maximum = nombres.reduce(
    (acc, n) => Math.max(acc, n), nombres[0]
);

console.log("Maximum :", maximum);

// Valeur totale du stock
const valeurStock = produits.reduce(
    (acc, p) => acc + p.prix * p.stock, 0
);

console.log("Valeur totale du stock :", valeurStock, "DH");

// Nombre de produits en rupture de stock
const rupture = produits.reduce(
    (acc, p) => acc + (p.stock === 0 ? 1 : 0), 0
);

console.log("Produits en rupture :", rupture);