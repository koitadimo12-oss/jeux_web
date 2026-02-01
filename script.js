function show(id) {
  document.querySelectorAll(".box").forEach(div => div.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

/* CALCULATRICE */
function calcul(op) {
  let a = Number(document.getElementById("a").value);
  let b = Number(document.getElementById("b").value);
  let res;

  if (op === "+") res = a + b;
  if (op === "-") res = a - b;
  if (op === "*") res = a * b;
  if (op === "/") res = b !== 0 ? a / b : "Erreur";

  document.getElementById("resCalc").textContent = "Résultat : " + res;
}

/* FACTORIELLE */
function factorielle() {
  let n = Number(document.getElementById("factN").value);
  if (n < 0) {
    document.getElementById("resFact").textContent = "Nombre invalide";
    return;
  }

  let f = 1;
  for (let i = 1; i <= n; i++) f *= i;

  document.getElementById("resFact").textContent = "Résultat : " + f;
}

/* NOMBRE PREMIER */
function verifierPremier() {
  let n = Number(document.getElementById("primeN").value);
  if (n < 2) {
    document.getElementById("resPrime").textContent = "Ce n'est pas premier";
    return;
  }

  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      document.getElementById("resPrime").textContent = "Ce n'est pas premier";
      return;
    }
  }

  document.getElementById("resPrime").textContent = "CS'est un nombre premier";
}

/* JEU DE HASARD */
function jouer() {
  let user = Number(document.getElementById("gameN").value);
  let random = Math.floor(Math.random() * 10) + 1;

  if (user === random) {
    document.getElementById("resGame").textContent =
      "Bravo 🎉 le nombre était " + random;
  } else {
    document.getElementById("resGame").textContent =
      "Perdu 😢 le nombre était " + random;
  }
}
