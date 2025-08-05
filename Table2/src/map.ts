const map = new Map<string, number>();
map.set("pomme", 3);
map.set("banane", 5);

console.log(map.get("pomme")); // 3
console.log(map.has("kiwi")); // false
