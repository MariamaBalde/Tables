// Un décorateur est une fonction spéciale utilisée pour ajouter des comportements ou modifier des classes, méthodes, propriétés ou paramètres.

// Définition d'un décorateur de classe
function Logger(constructor: Function) {
  console.log(`Classe créée : ${constructor.name}`);
}

// Application du décorateur à une classe
@Logger
class Person {
  constructor(public name: string) {}   //Classe créée : Person
}
// Définition