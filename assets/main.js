const pcNum = Math.floor(Math.random() * 101);
let isFind = false;

while (isFind === false) {
    const userNumber = Number(prompt("A che numero sto pensando?"));
    if (userNumber === pcNum) {
        isFind = true;
    } else if (userNumber > pcNum) {
        alert("Troppo alto");
    } else {
        alert("Troppo basso");
    }
}

alert("Bravo ci sei riuscito!!");