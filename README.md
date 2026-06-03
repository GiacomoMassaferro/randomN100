# Esercizio 12
Il computer pensa a un numero tra 1 e 100. L'utente indovina. Dopo ogni tentativo sbagliato, il computer dice "Troppo alto" o "Troppo basso" per aiutare l'utente.
## Procedimento
- dichiaro la variabile "pcNum" e la rendo randomica *101;
- dichiaro la variabile "isFind" e la rendo "false";
- dichiaro un ciclo while che continua finchè isFind == false;
    - dichiaro una costnate "userNumber" e faccio inserire tramite prompt un numero all'utente;
    - SE userNumber===pcNum;
        - isFind= true;
    - ALTRIMENTI SE userNumber>pcNum
        - stampo "Troppo alto";
    - ALTRIMENTI
        - stampo "Troppo basso";
- stampo "l'hai trovato",