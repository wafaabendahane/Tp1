let prix = "250";
let quantite = "3"; 
const tauxTVA = 0.20; 

console.log(typeof(prix));
console.log(typeof(quantite));
console.log(typeof(tauxTVA));

console.log(prix+quantite);
console.log(prix*quantite);

console.log(Number(prix));
console.log(Number(quantite));

let montantHT=prix*quantite;
console.log(montantHT);

let montantTVA=montantHT*tauxTVA;
console.log(montantTVA);

let montantTTC=montantHT*montantTVA;
console.log(montantTTC);