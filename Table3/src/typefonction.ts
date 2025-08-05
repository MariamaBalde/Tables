// Le type FUNCTION:Déclaration d’un type pour une fonction.

let greet: (name: string) => string;
greet = (name) => `Bonjour ${name}`;



// Surcharge de méthode et fonction :Même nom de fonction, signatures différentes.

function afficher(x: string): void;
function afficher(x: number): void;
function afficher(x: any) {
  console.log(x);
}


// Boolean, Enum, String, Number:Types primitifs

let actif: boolean = true;
enum Role { Admin, User }
let nom: string = "Ali";
let age: number = 25;


// Type union :Permet plusieurs types possibles.

let id: string | number;
id = "abc"; id = 123;


// Type never:Indique une fonction qui ne retourne jamais (ex: erreur)

function erreur(message: string): never {
  throw new Error(message);
}
