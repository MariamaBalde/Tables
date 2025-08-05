// Les valeurs primitives (number, string, boolean…) sont copiées par valeur.

let x:number = 30;
let y=x;

y=2;

console.log(y);
console.log(x);


// Référence :Les objets sont copiés par référence, donc car1 est modifié aussi
let car:{
    type:string,
    model:string,
    year:number
}={
type:"Toyota",
model:"corolla",
year:2009
};
let car1=car;
car1.type="Ford";
console.log(car);
console.log(car.type);


