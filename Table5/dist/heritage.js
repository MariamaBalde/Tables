"use strict";
class Animal {
    constructor(name) {
        this.name = name;
    }
    makeSound() {
        console.log("Generic animal sound");
    }
}
class Dog extends Animal {
    constructor(name) {
        super(name); 
    }
    makeSound() {
        console.log("Woof!");
    }
    fetch() {
        console.log("Fetching the ball!");
    }
}
const animal = new Animal("Generic Animal");
animal.makeSound(); 
const dog = new Dog("Buddy");
dog.makeSound();
dog.fetch();
