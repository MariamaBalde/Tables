"use strict";
//  explique comment exclure certains fichiers lors de la transpilation (généralement en TypeScript).
// c’est quoi la transpilation ?
// C'est Quand on écrit du code en TypeScript (.ts), il doit être transpilé (transformé) en JavaScript (.js) pour être compris par le navigateur ou Node.js.
console.log('Exclure un fichier cible \n  : tsconfig.json "exclude": ["src/monFichier.ts"]');
console.log('Exclure Tous les fichiers .dev.ts \n  : tsconfig.json "exclude": ["**/*.dev.ts"]');
console.log('Exclure Les .dev.ts de tout répertoire \n  : tsconfig.json "exclude": ["**/*.dev.ts"]');
console.log('Exclure Les fichiers de node_modules \n  : tsconfig.json "exclude": ["**/*.dev.ts"]');
