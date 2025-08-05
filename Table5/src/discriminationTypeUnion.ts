// permet de différencier les différents types possibles au sein de l'union

type Circle = { kind: "circle"; radius: number };
type Square = { kind: "square"; side: number };

type Shape = Circle | Square;

function area(shape: Shape) {
  if (shape.kind === "circle") return Math.PI * shape.radius ** 2;
  return shape.side ** 2;
}


// Type union (|)
let value: string | number;
value = "texte";
value = 42;

