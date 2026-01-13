let cognome = [];
let nome = [];
let mese = ["A","B","C","D","E","H","L","M","P","R","S","T"];

let csvContenuto = "CodiceFiscale\n"; 

function calcolo() {
  let c = document.getElementById('cognome').value;
  let n = document.getElementById('nome').value;
  let data = document.getElementById('datanascita').value;

  //COGNOM
  cognome = [];
  for (let i = 0; i < c.length; i++) {
    let lettera = c[i].toLowerCase();
    if (lettera >= "a" && lettera <= "z" && !"aeiou".includes(lettera)) {
      cognome.push(lettera);
    }
  }
  for (let i = 0; i < c.length && cognome.length < 3; i++) {
    let lettera = c[i].toLowerCase();
    if ("aeiou".includes(lettera)) {
      cognome.push(lettera);
    }
  }

  // NOME 
  nome = [];
  for (let i = 0; i < n.length; i++) {
    let ln = n[i].toLowerCase();
    if (!"aeiou".includes(ln)) {
      nome.push(ln);
    }
  }
  if (nome.length > 3) {
    nome.splice(1, 1);
  }
  for (let i = 0; i < n.length && nome.length < 3; i++) {
    let ln = n[i].toLowerCase();
    if ("aeiou".includes(ln)) {
      nome.push(ln);
    }
  }

  // DATA 
  let p = data.split("-");
  let a = p[0].slice(2);
  let m = parseInt(p[1]);
  let g = parseInt(p[2]);
  let ml = mese[m - 1];

  // SESSO
  let s = document.getElementById("sesso").value;
  if (s === "F") {
    g += 40;
  }
  //COMUNE
  let comune = document.getElementById("mySelect").value;
  let codcomune = comune ? comune.slice(-4) : "";

  //CODICE FISCALE
  let codice = (cognome.slice(0,3).join("") +nome.slice(0,3).join("") +a + ml + g + codcomune).toUpperCase();

  let controllo = codicecontrollo(codice);
  let codfisc = codice + controllo;
  document.getElementById("codice").innerHTML = "Codice: " + codfisc;
  aggiungiRigaCSV(codfisc);
}

function codicecontrollo(codice) {
  let somma = 0;
  let c,ascii,valore;

  for (let i = 0; i < 15; i++) {
    c = codice[i];
    ascii = c.charCodeAt(0);

    if ((i + 1) % 2 !== 0) {
      if (ascii >= 48 && ascii <= 57) {
        valore = (ascii - 48) * 2 + 1;
        if (valore > 9) valore -= 9;
      } else {
        valore = (ascii - 65) * 2 + 1;
        if (valore > 25) valore -= 26;
      }
    } else {
      valore = (ascii >= 48 && ascii <= 57) ? ascii - 48 : ascii - 65;
    }
    somma += valore;
  }

  return String.fromCharCode((somma % 26) + 65);
}

function aggiungiRigaCSV(codfisc) {
  csvContenuto += codfisc + "\n";
  console.log("CSV:\n" + csvContenuto);
}

function salvaCSV() {
  let blob = new Blob([csvContenuto], { type: "text/csv;charset=utf-8;" });
  let url = URL.createObjectURL(blob);

  let link = document.createElement("a");
  link.href = url;
  link.download = "codici_fiscali.csv";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

function ShowFile(input) {
  let inputfile = input.files[0];
  if (!inputfile) return;

  let reader = new FileReader();
  reader.readAsText(inputfile);

  reader.onload = function () {
    document.getElementById("out").value = reader.result;
    creaSelection(reader.result);
  };
}

function creaSelection(testo) {
  let x = document.getElementById("mySelect");
  x.innerHTML = "";

  let righe = testo.split("\r\n");
  for (let riga of righe) {
    let option = document.createElement("option");
    option.text = riga;
    x.add(option);
  }
}
