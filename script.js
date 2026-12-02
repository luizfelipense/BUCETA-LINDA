let cont1 = 0;
let cont2 = 0;
let cont3 = 0;
let cont4 = 0;
let fim = false;

function sortear() {
  if (fim) {
    return;
  }

  let sorteio = Math.floor(Math.random() * 4) + 1;

  if (sorteio === 1) {
    cont1++;
    document.getElementById("g1").innerText = cont1;
    if (cont1 === 10) {
      document.getElementById("vencedor").innerText = "Grupo 1 é o vencedor!";
      fim = true;
    }
  } else if (sorteio === 2) {
    cont2++;
    document.getElementById("g2").innerText = cont2;
    if (cont2 === 10) {
      document.getElementById("vencedor").innerText = "Grupo 2 é o vencedor!";
      fim = true;
    }
  } else if (sorteio === 3) {
    cont3++;
    document.getElementById("g3").innerText = cont3;
    if (cont3 === 10) {
      document.getElementById("vencedor").innerText = "Grupo 3 é o vencedor!";
      fim = true;
    }
  } else if (sorteio === 4) {
    cont4++;
    document.getElementById("g4").innerText = cont4;
    if (cont4 === 10) {
      document.getElementById("vencedor").innerText = "Grupo 4 é o vencedor!";
      fim = true;
    }
  }
}