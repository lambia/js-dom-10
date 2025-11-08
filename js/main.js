/*************************** DOM BASE **********************************/

//Preparazione dati
/*
const nome = prompt("Inserisci il tuo nome");
let color = prompt("Inserisci il tuo colore (in inglese)");
const allowedColors = [ "crimson", "orange", "goldenrod", "aqua" ];

//Elaborazione
if ( !allowedColors.includes(color) ) {
	color = "black";
}

//Output
document.querySelector("#risultato").innerHTML = `Benvenuto, ${nome}!`;
document.querySelector("#risultato").style.color = color;
document.querySelector("#risultato").style.fontSize = "12px";
*/

/*************************** CLICK **********************************/

// 1. Preparazione funzione da usare in event listener
// function onButtonClicked() {
// 	console.log("Cliccato!");
// }
// Evento con funzione precedentemente dichiarata
// document.querySelector("#bottone").addEventListener("click", onButtonClicked );

// 2. Evento con funzione anonima
// document.querySelector("#bottone").addEventListener("click", function () {
// 	console.log("cliccato");
// } );

// 3. Evento con arrow function
// document.querySelector("#bottone").addEventListener("click", () => {
// 	console.log("cliccato");
// 	// document.querySelector("#paragrafo").style.color = "red";
// 	document.querySelector("#paragrafo").classList.toggle("text-red");
// 	document.querySelector("#paragrafo").classList.toggle("text-green");
// } );

/**************************** HOVER *********************************/
// document.querySelector("#bottone").addEventListener("mouseover", () => {
// 	console.log("entra nel perimetro");
// 	document.querySelector("#paragrafo").classList.remove("text-red");
// } );

// document.querySelector("#bottone").addEventListener("mouseout", () => {
// 	console.log("esce dal perimetro");
// 	document.querySelector("#paragrafo").classList.add("text-red");
// } );

/**************************** SEGNAPOSTO *********************************/
//Preparazione elementi del dom
const bottone = document.querySelector("#bottone");

bottone.addEventListener("click", function(){
	const paragrafo = document.querySelector("#paragrafo");
	const classi = paragrafo.className;

	paragrafo.innerHTML = "Nuovo testo";
	console.log( classi );
	paragrafo.classList.toggle("text-red");
})