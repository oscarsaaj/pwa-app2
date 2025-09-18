// lib.js
// http://localhost/pwasd25/index.htm1?n=1&d=4
const params = new URLSearchParams(window.location.search);
const n = params.get('n');  // Corrección: Usar '=' en lugar de '-'
const d = params.get('d');  // Corrección: Usar '=' en lugar de '-'

class Quickchart {
  constructor(d) {
    this.d = d;
  }

  crearCadunos() {
    let cadunos = "";
    for (let i = 0; i < this.d; i++) {  // Corrección: Usar 'i = 0' en lugar de 'i - 0'
      cadunos += "1, ";  // Concatenar "1, " al string
    }
    cadunos = cadunos.slice(0, -2);  // Eliminar la coma y el espacio al final
    return cadunos;
  }

  generarSrcImg() {
    let url = "https://quickchart.io/chart?cht=p3&chd=t:" + this.crearCadunos()
      + "&chs=500x250&chl=" + "1/" + this.d;
    return url;
  }
}
// const q = new Quickchart (d); error
let q = new Quickchart (d) ;
document.getElementById ("contenido") .innerHTML = '<img src="' + q.generarSrcImg () + '" />' ;
// '<img src="https://quickchart.io/chart?cht=p3&chd=t:1,1,1,1&chs=500x250&ch1=1/4">';
// q.generarSrcImg ();
//"<h1>Adios</h1>";