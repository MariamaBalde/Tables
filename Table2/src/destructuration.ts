// La destructuration permet d'extraire des valeurs d'objets et de tableaux pour les assigner à des variables distinctes


// Déstructuration d'objets:
interface Personne {
  nom: string;
  age: number;
  ville?: string; // Propriété optionnelle
}

const personne: Personne = { nom: 'Dupont', age: 30, ville: 'Paris' };

// Déstructuration avec les mêmes noms de variables
const { nom, age } = personne;
console.log(nom); // Affiche "Dupont"
console.log(age); // Affiche 30

// Déstructuration avec des noms de variables différents
const { nom: nomPersonne, age: agePersonne, ville = 'Non renseignée' } = personne;
console.log(nomPersonne); 
console.log(agePersonne); 
console.log(ville); 

const { profession = 'Inconnu' } = personne;
console.log(profession); 


const nombres: number[] = [1, 2, 3, 4, 5];

const [premier, deuxieme, troisieme] = nombres;
console.log(premier); 
console.log(deuxieme);
console.log(troisieme); 

const [, , troisiemeElement] = nombres;
console.log(troisiemeElement); 

const [premierElement, ...autresElements] = nombres;
console.log(premierElement); 
console.log(autresElements); 

const [premierElementAvecDefault = 0, deuxiemeElementAvecDefault = 0, troisiemeElementAvecDefault = 0, quatriemeElementAvecDefault = 0, cinquiemeElementAvecDefault = 0, sixiemeElementAvecDefault = 0] = nombres;
console.log(premierElementAvecDefault); 
console.log(sixiemeElementAvecDefault); 