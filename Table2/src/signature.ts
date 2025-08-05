// Index Signature: Permet de typer dynamiquement un objet dont les clés ne sont pas toutes connues à l’avance.

interface LanguageDictionnary{
    [key:string]:string;
}

const languages : LanguageDictionnary ={
      en: "English",
  fr: "French",
  es: "Spanish",

};

// ajouter d'autres language dans dictionnary
languages.de="German";

console.log(languages.en);



type Produit = {
  name: string;
  price: number;
  stock: {
    [taille: string]: number;
  };
};

const tShirt: Produit = {
  name: "T-Shirt",
  price: 20,
  stock: {
    S: 10,
    M: 15,
    L: 5,
  },
};

console.log(tShirt.stock["M"]); // Affiche 15

