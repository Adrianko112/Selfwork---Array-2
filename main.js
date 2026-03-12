// Scrivi un programma che dato un array di numeri, calcoli la media dei valori e restituisca in output la media e tutti i valori minori della media:  

// Esempio:
//     Input: a = [3, 5, 10, 2, 8]
//     Output: media = 5.6, valori minori = [3, 5, 2]

// Variante:
//   Stampa anche quanti sono i valori minori della media e quanti quelli maggiori.


//funzione 

function media_e_valori(array) {
    //calcolo la somma con .reduce()

    let somma=array.reduce((tot, num)=> tot+num);

    //stampo la somma 

    console.log(somma);

    //calcolo la media 

    let media=somma/array.length;

    //stampo la media 

    console.log(media);

    //filtro i valori sotto la media

    let sotto=array.filter(num=>num <media); 

    //stampo i valori

    console.log(sotto);

    //filtro i valori sopra la media

    let sopra=array.filter(num=>num>media);

    //stampo i valori

    console.log(sopra);
}

let a = [3, 5, 10, 2, 8];
//avvio funzione

media_e_valori(a);


    
    
