"use strict";
// var, let et const sont des mots-clés utilisés pour déclarer des variables, chacun avec des règles de portée et des capacités de réaffectation distinctes.
// var:Portée fonctionnelle → la variable est visible dans toute la fonction où elle est déclarée.
// function testVar() {
//       console.log(a); // undefined (pas erreur !)
//   var a = 10;
// //   console.log(a); // 10
// }
// testVar();
// let Portée : bloc ({}) 
function testLet() {
    //   console.log(b); 
    let b = 20;
    console.log(b); // 20
}
testLet();
// const Portée : bloc également.
const PI = 3.14;
// PI = 3.1415; // Erreur : reassignation 
const user = { name: "Alice" };
user.name = "Bob"; //Possible : on modifie l’objet
console.log(user);
