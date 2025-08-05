// foreach

const fruits = ["pomme", "banane", "orange"];
fruits.forEach((fruit) => console.log(fruit));


// lastIndexOf

const names = ["Ali", "Binta", "Ali"];
console.log(names.lastIndexOf("Ali")); // 2


// every

const ages = [20, 25, 30];
const allAdults = ages.every(age => age >= 18); // true


// unshift:Ajoute un ou plusieurs éléments au début du tableau.




const arr = [2, 3];
arr.unshift(1); // [1, 2, 3]


// splice:Ajoute/supprime/remplace des éléments à un index donné.

const numbers = [1, 2, 3, 4];
numbers.splice(1, 2, 10, 11); 

//  filter:Renvoie un nouveau tableau avec les éléments qui passent un test.

const nums = [1, 2, 3, 4];
const even = nums.filter(n => n % 2 === 0); // [2, 4]

//  shift:Retire et retourne le premier élément du tableau.

const colors = ["rouge", "vert", "bleu"];
const first = colors.shift(); // "rouge"


// reduce:Réduit le tableau à une seule valeur.

const total = [1, 2, 3, 4].reduce((acc, val) => acc + val, 0); // 10

// concat:Concatène plusieurs tableaux.

const a = [1, 2];
const b = [3, 4];
const result = a.concat(b); // [1, 2, 3, 4]


// some:Teste si au moins un élément passe un test.

const scores = [12, 8, 19];
const hasPassed = scores.some(score => score >= 10); // true


// pop:Supprime le dernier élément du tableau et le retourne.

const stack = [1, 2, 3];
const last = stack.pop(); 

// join:Transforme un tableau en chaîne de caractères.

const words = ["je", "suis", "là"];
console.log(words.join(" ")); // "je suis là"
