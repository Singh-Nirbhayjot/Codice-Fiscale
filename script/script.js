let cognome = [];
let nome = [];
let mese=["A","B","C","D","E","H","L","M","P","R","S","T"]
function calcolo() {
  let c = document.getElementById('cognome').value;
  let n = document.getElementById('nome').value;
  let data=document.getElementById('datanascita').value;
//cognome
  cognome = [];
  for (let i = 0; i < c.length; i++) {
    let lettera = c[i].toLowerCase();
    if (lettera >="a" && lettera<="z" && "aeiou".indexOf(lettera)==-1) {  //nel caso ci siano spazi controlla se è una lettera dell'alfabeto
      cognome.push(lettera);
    }
    }
    for(let i=0; i<c.length && cognome.length<3 ; i++){
        let lettera=c[i].toLowerCase();
        if(lettera >="a" && lettera<="z" && "aeiou".includes(lettera)){
            cognome.push(lettera);
        }
    }
    //nome
    nome=[];
  for (let i = 0; i < n.length; i++) {
    let ln = n[i].toLowerCase(); //ln=lettera nome
    if ("aeiou".indexOf(ln) == -1) {
      nome.push(ln);
    }
}
if(nome.length>3){
    nome.splice(1,1);
}
    for (let i = 0; i < n.length && nome.length<3; i++) {
    let ln = n[i].toLowerCase();
     if("aeiou".includes(ln)){
            nome.push(ln);
  }
}
//data di nascita
let p=data.split('-');
let a=p[0].slice(2);
let m=parseInt(p[1]);
let g=parseInt(p[2]);
if(m>=1 && m<=12){
  ml= mese[m-1];
}
//sesso
let s= document.getElementById('sesso').value;
if(s=="F"){
  g=g+40;
}
let comune =document.getElementById("mySelect").value;
let codcomune=comune.slice(-4);
let codice=(cognome.slice(0,3).join("") + nome.slice(0,3).join("") + a + ml + g + codcomune).toUpperCase();
codicecontrollo(codice);
  document.getElementById('codice').innerHTML = "Codice: " + (cognome.slice(0,3).join("") + nome.slice(0,3).join("") + a + ml + g + codcomune + codicecontrollo(codice)).toUpperCase();
}
function codicecontrollo(codice){
  let somma = 0;
  let i, c, valore, resto, ascii;

  for(i = 0; i < 15; i++){
    c = codice[i].toUpperCase();
    ascii = c.charCodeAt(0);

    if ((i + 1) % 2 != 0) {  

      if (ascii >= 48 && ascii <= 57) { 
        valore = (ascii - 48) * 2 + 1;
        if (valore > 9) valore = valore + 1;
      } else {
        valore = (ascii - 65) * 2 + 1;
        if (valore > 25) valore = valore - 26;
      }

    } else {               

      if (ascii >= 48 && ascii <= 57)
        valore = ascii - 48;
      else
        valore = ascii - 65;

    }

    somma = somma + valore;
  }

  resto = somma % 26;
  return String.fromCharCode(resto + 65);
}

function ShowFile(input){
  let testo="";
  let inputfile= input.files[0];

  if(inputfile){
    let reader= new FileReader();
    reader.readAsText(inputfile);

    reader.onload= function(){
      testo = reader.result;
      document.getElementById('out').value=testo;
      creaSelection(testo);
    }
  }
}
function creaSelection(testo){
  let x=document.getElementById('mySelect');
  x.innerHTML="";

  let myArray= testo.split("\r\n");
  for(let i=0; i<myArray.length;i++){
    let option=document.createElement("option");
    option.text=myArray[i];
    x.add(option);
  }
}