function identity<T>(arg: T): T {
  return arg;
}
identity<string>("test"); 


// Type object

let user: { nom: string; age: number } = { nom: "Ali", age: 30 };

// Alias ou type personnalisé

type User = { nom: string; age: number };


// Type objet anonyme

const livre: { titre: string, pages: number } = {
  titre: "TS pour débutants", pages: 200
};