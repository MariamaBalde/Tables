"use strict";
// permettent d'attribuer une valeur initiale à un paramètre lorsqu'il n'est pas fourni lors de l'appel de la fonction
function saluer(nom = "monde") {
    console.log(`Bonjour, ${nom} !`);
}
saluer();
saluer("Alice");
