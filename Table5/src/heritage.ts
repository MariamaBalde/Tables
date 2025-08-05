
class Animal {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  makeSound(): void {
    console.log("Generic animal sound");
  }
}

class Dog extends Animal {
  constructor(name: string) {
    super(name); 
  }

  makeSound(): void {
    console.log("Woof!");
  }

  fetch(): void {
    console.log("Fetching the ball!");
  }
}

const animal = new Animal("Generic Animal");
animal.makeSound(); 

const dog = new Dog("Buddy");
dog.makeSound(); 
dog.fetch();       