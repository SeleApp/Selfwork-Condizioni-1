let voto = 25;


//if (voto <= 18) {
//    console.log("Insufficiente");
//} else if (voto > 18 && voto <= 21) {
//    console.log("Sufficiente");
//} else if (voto > 21 && voto <= 24) {
//    console.log("Buono");
//} else if (voto > 24 && voto <= 27) {
//    console.log("Distinto");
//} else if (voto > 27 && voto <= 29) {
//   console.log("Ottimo");
//} else if (voto === 30) {
 //   console.log("Eccellente");
//} else {
//    console.log("Voto non valido");
//}

let giudizio;

switch (true) {
    case voto <= 18:
        giudizio = "Insufficiente";
        break;
    case voto > 18 && voto <= 21:
        giudizio = "Sufficiente";
        break;
    case voto > 21 && voto <= 24:
        giudizio = "Buono";
        break;
    case voto > 24 && voto <= 27:
        giudizio = "Distinto";
        break;
    case voto > 27 && voto <= 29:
        giudizio = "Ottimo";
        break;
    case voto === 30:
        giudizio = "Eccellente";
        break;
    default:
        giudizio = "Voto non valido";
}

console.log(giudizio);
