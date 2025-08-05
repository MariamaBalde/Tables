"use strict";
// permet de fournir une valeur par défaut uniquement si la valeur est null ou undefined.
const valeur1 = 0;
const valeur2 = '';
const valeur3 = null;
const resultat1 = valeur1 || 42; // avec ||
const resultat2 = valeur1 !== null && valeur1 !== void 0 ? valeur1 : 42; // avec ??
console.log(resultat1); // 42 -> car 0 est falsy pour ||
console.log(resultat2); // 0  -> car 0 n’est PAS null/undefined
// const resultat3 = valeur2 || "Texte par défaut"; // avec ||
// const resultat4 = valeur2 ?? "Texte par défaut"; // avec ??
// console.log(resultat3); // "Texte par défaut" -> car '' est falsy
// console.log(resultat4); // ""  -> car '' n’est pas null/undefined
const resultat5 = valeur3 || 8; // avec ||
const resultat6 = valeur3 !== null && valeur3 !== void 0 ? valeur3 : "Texte par défaut"; // avec ??
console.log(resultat5); // "Texte par défaut" -> car null est falsy
console.log(resultat6); // "Texte par défaut" -> car null est null/undefined
