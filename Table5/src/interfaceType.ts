// Les interfaces servent à décrire la structure des objets en spécifiant les propriétés et leurs types.

interface Person {
  name: string;
  age: number;
  greet: () => void;
}

const user: Person = {
  name: "John",
  age: 30,
  greet: () => console.log("Hello!")
};

console.log(user.name);

// Les types sont utilisés pour créer des alias pour des types de données, y compris des types primitifs, des objets, des unions et des intersection
type ID = string | number;

type AnimalType = {
  name: string;
};

type DogType = AnimalType & { breed: string };

const myDog: DogType = {
  name: "Buddy",
  breed: "Golden Retriever",
};

console.log(myDog.name);
console.log(myDog.breed);
