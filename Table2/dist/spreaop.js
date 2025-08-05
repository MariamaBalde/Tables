"use strict";
// utilisé pour copier ou fusionner des objets/tableaux.
const a = [1, 2];
const b = [...a, 3];
console.log(b);
const obj1 = { nom: "Mariama" };
const obj2 = Object.assign(Object.assign({}, obj1), { prenom: "Balde" });
console.log(obj2);
const fruits = ["banane", "pomme"];
// const copieFruits = [...fruits];
// console.log(copieFruits); // ["banane", "pomme"]
const copieFruits = fruits; // Modifie fruits aussi
console.log(copieFruits); // ["banane", "pomme"]
