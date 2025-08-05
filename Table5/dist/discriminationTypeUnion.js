"use strict";
// permet de différencier les différents types possibles au sein de l'union
function area(shape) {
    if (shape.kind === "circle")
        return Math.PI * shape.radius ** 2;
    return shape.side ** 2;
}
// Type union (|)
let value;
value = "texte";
value = 42;
