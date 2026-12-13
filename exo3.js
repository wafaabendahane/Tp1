let produit = {
    id: 1,
    nom: "Clavier",
    prix: 250,
    quantite: 2,
    categorie: "Informatique"
};

produit.prix = 280;
produit.disponible = true;
produit.description = null;
delete produit.categorie;

console.log("Marque :", produit.marque); 