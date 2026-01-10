// https://it.javascript.info/file
// https://www.html.it/pag/52042/loggetto-filereader/

function showFile(input) {
  let testo="";
  let inputfile = input.files[0];   //input.files è un array perche' si possono selezionare più file. 
   
  alert(`File name: ${inputfile.name}`); // e.s comuni.txt
  alert(`Last modified: ${inputfile.lastModified}`); 

  if(inputfile){
    let reader = new FileReader();
   
    reader.readAsText(inputfile);       //inputfile è l'oggetto da leggere come testo
  
    reader.onload = function() {   //al termine del caricamento viene generato l'evento load
          testo=reader.result;   //prop. result di target dell'oggetto "e" mi consente di accedere al contenuto del file
         
          document.getElementById("out").value=testo;
         
          creaSelection(testo);
  }
}
}

function creaSelection(testo){

  let x = document.getElementById("mySelect");
  let option;

  let myArray = testo.split("\r\n");
  for(let i=0;i<myArray.length;i++){
      option = document.createElement("option");
      option.text = myArray[i];
      x.add(option);
 }
}

