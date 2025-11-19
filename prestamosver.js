//Alumno : Raul David Plata Oropeza
//Bases de datos
// Ciclo 2025V
//Carrera: ICOM
//Avance 3 

//const { html2pdf } = require("html2pdf.js");

 
//import { html2pdf } from "html2pdf.js";

//export function convertHtmlPdf(element){
  //const ventana = document.getElementById(element);
  //html2pdf().from(ventana).save()
//}


fetch('/sesion')
      .then(res => res.json())
      .then(data => {
          document.getElementById('perfil').textContent = data.usuario;
      });

fetch('/verprestamo')
    .then(response => response.json())
    .then(data => {
    const listaPrestamos = data.map(
      prestamo => `<lis ><lim> ${prestamo.id_solicitante_alumno} </lim> <lim> ${prestamo.id_solicitante_profesor} </lim> <lim> ${prestamo.nombre} </lim> <lim> ${prestamo.apellidop} </lim> <lim> ${prestamo.apellidom} </lim> <libg> ${prestamo.id_libro} </libg> <lim> ${prestamo.fecha_limite_entrega} </lim> <lism> ${prestamo.multa} </lism> </lis>`
    ).join('');
    document.getElementById('contAdeudo').innerHTML = `<ul>${listaPrestamos}</ul>`;
  })
    .catch(error => console.error('ERROR!!!!!!:', error));

function crearPDF(){
      const ventana = document.getElementById("enviar");
      html2pdf().from(ventana).set({
        margin:1,
        filename:"recibo.pdf",html2canvas:{
          scale:2
        },
        jsPDF:{
          unit:'in',
          format:'letter',
          orientation:'portrait'
        }
      }).save()
};