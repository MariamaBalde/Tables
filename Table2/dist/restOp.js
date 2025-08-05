"use strict";
// Permet de gérer un nombre illimité de paramètres.
function maFonction(param1, param2, ...lesAutresArguments) {
    console.log("param1:", param1);
    console.log("param2:", param2);
    console.log("lesAutresArguments:", lesAutresArguments);
}
maFonction(1, 2, 3, 4, 5);
// Affiche :
// param1: 1
// param2: 2
// lesAutresArguments: [3, 4, 5]
function safeSum(...values) {
    return values;
}
// : any[] :signifie que values est un tableau contenant des éléments de n'importe quel type (any)
console.log(safeSum(1, true, "text", null, 5)); // Affiche 1 true  "text" null 5
