"use strict";
//  Constructor, méthode, this
var _a;
class Person {
    constructor(nom) {
        this.nom = nom;
    }
    direBonjour() {
        return `Bonjour ${this.nom}`;
    }
}
// Constructeur privé
// Empêche l’instanciation externe.
class Singleton {
    constructor() { }
    static getInstance() {
        return Singleton.instance || (Singleton.instance = new Singleton());
    }
}
// Private, public
class User1 {
    constructor(motDePasse, nom) {
        this.motDePasse = motDePasse;
        this.nom = nom;
    }
}
class Oiseau {
    voler() {
        console.log("Je vole !");
    }
}
// Initialisation courte dans le constructeur
class Utilisateur {
    constructor(nom, age) {
        this.nom = nom;
        this.age = age;
    }
}
// Classe générique
class Boite {
    constructor(contenu) {
        this.contenu = contenu;
    }
}
// Fill
const tableau = new Array(3).fill(0);
// Interface et classe abstraite
class Animal {
}
// Decorator factory
function Logger(prefix) {
    return function (constructor) {
        console.log(`${prefix} - ${constructor.name}`);
    };
}
// Chaînage optionnel
const client = { nom: "Ali", adresse: { ville: "Dakar" } };
console.log((_a = client.adresse) === null || _a === void 0 ? void 0 : _a.ville);
// Override
class A {
    parler() { console.log("A"); }
}
class B extends A {
    parler() { console.log("B"); }
}
// Getters et setters
class Voiture {
    constructor() {
        this._vitesse = 0;
    }
    get vitesse() { return this._vitesse; }
    set vitesse(v) { if (v > 0)
        this._vitesse = v; }
}
// Tuple
const tuple = ["Ali", 25];
let role = "admin";
