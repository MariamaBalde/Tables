"use strict";
// Le type FUNCTION:Déclaration d’un type pour une fonction.
let greet;
greet = (name) => `Bonjour ${name}`;
function afficher(x) {
    console.log(x);
}
// Boolean, Enum, String, Number:Types primitifs
let actif = true;
var Role;
(function (Role) {
    Role[Role["Admin"] = 0] = "Admin";
    Role[Role["User"] = 1] = "User";
})(Role || (Role = {}));
let nom = "Ali";
let age = 25;
// Type union :Permet plusieurs types possibles.
let id;
id = "abc";
id = 123;
// Type never:Indique une fonction qui ne retourne jamais (ex: erreur)
function erreur(message) {
    throw new Error(message);
}
