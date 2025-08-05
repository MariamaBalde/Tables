"use strict";
class Person {
    constructor(name) {
        this.name = name;
    }
    greet() {
        console.log(`Salut, je suis ${this.name}`);
    }
}
console.log(Person.greet());
