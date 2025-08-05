
class Person {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  greet(): void {
    console.log(`Salut, je suis ${this.name}`);
  }
}

const person = new Person("Mariama");
person.greet();
