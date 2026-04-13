// While-oppgaver (VG1) – JavaScript
// Kjør i nettleser-konsoll eller med Node (oppgave 6 trenger prompt i nettleser).

function oppgave1() {
  // 1) Skriv ut tallene fra 0 til 10
  let i = 0;
  while (i <= 10) {
    console.log(i);
    i++;
  }
}

function oppgave2() {
  // 2) Skriv ut alle partall mellom 1 og 10
  let i = 2;
  while (i <= 10) {
    console.log(i);
    i += 2;
  }
}

function oppgave3() {
  // 3) Vis oddetallene fra og med 9 til og med 1
  let i = 9;
  while (i >= 1) {
    console.log(i);
    i -= 2;
  }
}

function oppgave4() {
  // 4) Summer alle tallene fra 1 til 5 og skriv ut summen
  let i = 1;
  let sum = 0;
  while (i <= 5) {
    sum += i;
    i++;
  }
  console.log(sum);
}

function oppgave5() {
  // 5) Skriv ut:
  // #
  // ##
  // ###
  // ####
  // #####
  let tekst = "";
  let i = 1;
  while (i <= 5) {
    tekst += "#";
    console.log(tekst);
    i++;
  }
}

function oppgave6() {
  // 6) Gjette-spill (bruker prompt) – funker i nettleser
  if (typeof prompt !== "function") {
    console.log('Oppgave 6 bruker "prompt" og må kjøres i nettleser.');
    console.log("Tips: Åpne DevTools Console og kall oppgave6().");
    return;
  }

  let hemmelig = Math.floor(Math.random() * 100) + 1;
  let gjett = 0;

  while (gjett !== hemmelig) {
    gjett = parseInt(prompt("Gjett et tall mellom 1 og 100:"), 10);

    if (gjett < hemmelig) console.log("For lavt!");
    else if (gjett > hemmelig) console.log("For høyt!");
    else console.log("Riktig!");
  }
}

function oppgave7() {
  // 7) FizzBuzz 1 til 100
  let i = 1;
  while (i <= 100) {
    if (i % 15 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
    i++;
  }
}

function oppgave8(rader, kolonner) {
  // 8) Rektangel av stjerner (*)
  // Eksempel: oppgave8(4, 5)
  let r = 1;
  while (r <= rader) {
    let linje = "";
    let k = 1;
    while (k <= kolonner) {
      linje += "*";
      k++;
    }
    console.log(linje);
    r++;
  }
}

function oppgave9() {
  // 9) Første 10 tall i Fibonacci-sekvensen
  let a = 0;
  let b = 1;
  let count = 0;

  while (count < 10) {
    console.log(a);
    let neste = a + b;
    a = b;
    b = neste;
    count++;
  }
}

// Kjør én oppgave av gangen (fjern // på den du vil kjøre):
// oppgave1();
// oppgave2();
// oppgave3();
// oppgave4();
// oppgave5();
// oppgave6(); // nettleser
// oppgave7();
// oppgave8(4, 5);
// oppgave9();

