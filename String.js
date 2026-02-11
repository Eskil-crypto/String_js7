//Oppgave 1

let tekst = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lengde = tekst.length;

console.log(lengde);


//Oppgave 2

function minTekst(tekst) {
  if (tekst.length === 0) {
    return "Teksten er tom";
  } else {
    return "Teksten er ikke tom";
  }
}

// Tester funksjonen
console.log(minTekst(''));           // Teksten er tom
console.log(minTekst('Røyken VGS')); // Teksten er ikke tom


//Oppgave 3

let tekst_2 = "HELLO WORLD";

let posisjon = tekst_2.indexOf("W");

console.log(posisjon); 


//Oppgave 4


// Forskjell på charAt() og at():
// charAt(index) - finner tegnet på den plassen du skriver, funker ikke med negative tall
// at(index) - finner tegnet på den plassen, kan bruke negative tall for å starte bakfra



//Oppgave 5

// Forskjell på slice(), substring() og substr():
// slice(start, slutt) - tar en del av teksten fra start til slutt, man kan bruke negative tall
// substring(start, slutt) - tar en del av teksten fra start til slutt, man kan IKKE bruke negative tall
// substr(start, lengde) - tar en del av teksten fra start, og så mange tegn du vil (lengde)




//OppgAVE 6

let tekst_3 = "Apple, Banana, Kiwi";

let Apple = tekst_3.slice(7, 13);

console.log(Apple);


//Oppgave 7

let tekst_4 = "Apple, Banana, Kiwi";

let Banana = tekst_4.substring(7, 13)

console.log(Banana);


//Oppgave 8

let tekst_5 = "Apple, Banana, Kiwi";

let Kiwi = tekst_5.substr(7, 6)


console.log(Kiwi);


//Oppgave 9

let tekst_6 = "Hello World";

let Hello = tekst_6.toUpperCase()

console.log(Hello);


//Oppgave 10

let tekst_7 = "Hello World"

let World = tekst_7.toLowerCase();

console.log(World);


//Oppgave 11

let tekst_8 = `     Røyken Videregående Skole      `

console.log(tekst_8.trim().split(" "));



//Oppgave 12

let tekst_9 = ""

let palindrome = tekst_9.split("").reverse().join()

if (palindrome === tekst_9) {
    console.log("Teksten er et palindrom");
} else {
    console.log("Teksten er ikke et palindrom");
}


//Oppgave 13

let alfabet = "lekser"
let corr = alfabet.split("").sort().join("")
console.log(corr)

//Oppgave 14

