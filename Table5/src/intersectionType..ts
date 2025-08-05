// est une fonctionnalité qui permet de combiner plusieurs types en un seul type qui possède toutes les propriétés et méthodes de chacun des types combinés

interface A {
  x: number;
  y: string;
}

interface B {
  z: boolean;
  w: number;
}

type C = A & B;

const myVar: C = {
  x: 1,
  y: "hello",
  z: true,
  w: 2,
};