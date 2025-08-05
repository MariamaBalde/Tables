//  Constructor, méthode, this

class Person {
  nom: string;
  constructor(nom: string) {
    this.nom = nom;
  }
  direBonjour() {
    return `Bonjour ${this.nom}`;
  }
}
// Constructeur privé
// Empêche l’instanciation externe.


class Singleton {
  private static instance: Singleton;
  private constructor() {}
  static getInstance() {
    return Singleton.instance || (Singleton.instance = new Singleton());
  }
}
// Private, public

class User1 {
  private motDePasse: string;
  public nom: string;
  constructor(motDePasse: string, nom: string) {
    this.motDePasse = motDePasse;
    this.nom = nom;
  }
}
// Interface et classe concrète

interface Volant {
  voler(): void;
}
class Oiseau implements Volant {
  voler() {
    console.log("Je vole !");
  }
}
// Initialisation courte dans le constructeur

class Utilisateur {
  constructor(public nom: string, private age: number) {}
}
// Classe générique

class Boite<T> {
  contenu: T;
  constructor(contenu: T) {
    this.contenu = contenu;
  }
}
// Fill

const tableau = new Array(3).fill(0); 
// Interface et classe abstraite

abstract class Animal {
  abstract parler(): void;
}
// Decorator factory

function Logger(prefix: string) {
  return function (constructor: Function) {
    console.log(`${prefix} - ${constructor.name}`);
  };
}
// Attribut en lecture seule dans une interface

interface Livre {
  readonly titre: string;
}
// Chaînage optionnel

const client = { nom: "Ali", adresse: { ville: "Dakar" } };
console.log(client.adresse?.ville); 
// Override

class A {
  parler() { console.log("A"); }
}
class B extends A {
  override parler() { console.log("B"); }
}
// Héritage entre interfaces

interface A {
  nom: string;
}
interface B extends A {
  age: number;
}
// Getters et setters

class Voiture {
  private _vitesse = 0;
  get vitesse() { return this._vitesse; }
  set vitesse(v: number) { if (v > 0) this._vitesse = v; }
}
// Interface comme type de fonction

interface Addition {
  (a: number, b: number): number;
}
// Fonction générique
// Keyof

type User = { nom: string; age: number };
type CleUser = keyof User; 

interface Client {
  nom: string;
  email?: string;
  parler?(): void;
}

// Tuple

const tuple: [string, number] = ["Ali", 25];
// Literal

type Role = "admin" | "user";
let role: Role = "admin";