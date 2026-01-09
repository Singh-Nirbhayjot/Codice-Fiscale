let cognome = [];
let nome = [];
function calcolo() {
  let c = document.getElementById('cognome').value;
  let n = document.getElementById('nome').value;
  let a = document.getElementById('anno').value;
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
if(isNaN(a)){
    alert("Inserisci numero su anno di nascita");
}
let anno= a.slice(2);
let comune =document.getElementById("mySelect").value;
let codcomune=comune.slice(-4);
  document.getElementById('codice').innerHTML = "Codice: " + (cognome.slice(0,3).join("") + nome.slice(0,3).join("") + anno + codcomune).toUpperCase();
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