// Colonna sonora della presentazione.
// Brani di Kevin MacLeod (incompetech.com), licenza Creative Commons BY 4.0:
// https://creativecommons.org/licenses/by/4.0/  (crediti anche in CREDITI.txt e nella slide finale)
//
// Questa è la scelta PREDEFINITA. Durante la presentazione il pannello Impostazioni
// (tasto S, o il pulsante nella schermata iniziale) permette di ascoltare i brani,
// sceglierli, cambiarne l'ordine e il brano di chiusura; le scelte restano salvate
// su quel computer.
//
// "guadagno" pareggia il volume percepito dei brani (misurato con ffmpeg ebur128,
// riferimento -20 LUFS) senza modificare i file. Per aggiungere un brano: mettere l'mp3
// nella cartella musica/ e aggiungere una riga qui (durata in secondi).
const MUSICA = {
  // scaletta principale, in quest'ordine, poi ricomincia
  ciclo: [
    { file: "musica/carefree.mp3",       titolo: "Carefree",       atmosfera: "ukulele, allegro",      durata: 205, guadagno: 1.00 },
    { file: "musica/life-of-riley.mp3",  titolo: "Life of Riley",  atmosfera: "spensierato",           durata: 235, guadagno: 0.75 },
    { file: "musica/wholesome.mp3",      titolo: "Wholesome",      atmosfera: "chitarra acustica",     durata: 364, guadagno: 0.65 },
    { file: "musica/folk-round.mp3",     titolo: "Folk Round",     atmosfera: "folk",                  durata: 184, guadagno: 0.87 },
    { file: "musica/sunshine-a.mp3",     titolo: "Sunshine A",     atmosfera: "solare",                durata: 202, guadagno: 0.38 },
    { file: "musica/inspired.mp3",       titolo: "Inspired",       atmosfera: "ispirato",              durata: 286, guadagno: 0.43 },
  ],
  // parte quando arriva la slide finale
  finale: { file: "musica/lasting-hope.mp3", titolo: "Lasting Hope", atmosfera: "emozionante", durata: 144, guadagno: 0.69 },
  autore: "Kevin MacLeod (incompetech.com)",
  licenza: "CC BY 4.0",
};
