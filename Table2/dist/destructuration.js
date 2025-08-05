"use strict";
// La destructuration permet d'extraire des valeurs d'objets et de tableaux pour les assigner à des variables distinctes
const personne = { nom: 'Dupont', age: 30, ville: 'Paris' };
// Déstructuration avec les mêmes noms de variables
const { nom, age } = personne;
console.log(nom); // Affiche "Dupont"
console.log(age); // Affiche 30
// Déstructuration avec des noms de variables différents
const { nom: nomPersonne, age: agePersonne, ville = 'Non renseignée' } = personne;
console.log(nomPersonne); // Affiche "Dupont"
console.log(agePersonne); // Affiche 30
console.log(ville); // Affiche "Paris"
// Utilisation de valeurs par défaut
const { profession = 'Inconnu' } = personne;
console.log(profession); // Affiche "Inconnu"
// Déstructuration de tableaux
const nombres = [1, 2, 3, 4, 5];
// Déstructuration simple
const [premier, deuxieme, troisieme] = nombres;
console.log(premier); // Affiche 1
console.log(deuxieme); // Affiche 2
console.log(troisieme); // Affiche 3
// Ignorer des éléments
const [, , troisiemeElement] = nombres;
console.log(troisiemeElement); // Affiche 3
// Déstructuration avec le reste
const [premierElement, ...autresElements] = nombres;
console.log(premierElement); // Affiche 1
console.log(autresElements); // Affiche [2, 3, 4, 5]
// Utilisation de valeurs par défaut
const [premierElementAvecDefault = 0, deuxiemeElementAvecDefault = 0, troisiemeElementAvecDefault = 0, quatriemeElementAvecDefault = 0, cinquiemeElementAvecDefault = 0, sixiemeElementAvecDefault = 0] = nombres;
console.log(premierElementAvecDefault); // Affiche 1
console.log(sixiemeElementAvecDefault); // Affiche 0
