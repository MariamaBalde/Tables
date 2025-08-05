"use strict";
const source = { a: 1, b: { c: 2 } };
const shallowCopy = Object.assign({}, source);
shallowCopy.a = 3;
shallowCopy.b.c = 4;
console.log(source); // { a: 1, b: { c: 4 } } {copie par valeur,copie par reference}
console.log(shallowCopy); // { a: 3, b: { c: 4 } }
