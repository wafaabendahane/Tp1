let panier = [
    { id: 1, nom: "Clavier", prix: 250 },
    { id: 2, nom: "Souris", prix: 150 },
    { id: 3, nom: "Ecran", prix: 1800 }
];


console.log("Nombre de produits :", panier.length);


console.log("Premier produit :", panier[0]);
console.log("Dernier produit :", panier[panier.length - 1]);


panier.push({ id: 4, nom: "Casque", prix: 350 });


panier.unshift({ id: 5, nom: "Webcam", prix: 400 });
console.log("Après ajouts (push/unshift) :", panier);

let dernierSupprime = panier.pop();
console.log("Dernier supprimé :", dernierSupprime);

let premierSupprime = panier.shift();
console.log("Premier supprimé :", premierSupprime);

panier.splice(1, 1);
console.log("Après suppression à l'indice 1 :", panier);

panier.reverse();
console.log("Panier inversé :", panier);

let copiePanier = [...panier];

copiePanier[0].prix = 9999;

console.log("Premier produit de copiePanier :", copiePanier[0]);
console.log("Premier produit de panier (original) :", panier[0]);
