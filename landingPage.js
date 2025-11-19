//Alumno : Raul David Plata Oropeza
//Bases de datos
// Ciclo 2025V
//Carrera: ICOM
//Avance 3 
fetch('/sesion')
      .then(res => res.json())
      .then(data => {
          document.getElementById('perfil').textContent = data.usuario;
      });

fetch('/verprestamo')
    .then(response => response.json())
    .then(data => {
    const listaprestamo = data.map(
      prestamo=> `<lis ><lim> ${prestamo.nombre} </lim> <li> ${prestamo.apellidop} </li> <li> ${prestamo.apellidom} </li> <li> ${prestamo.id_libro} </li> <li> ${prestamo.fecha_limite_entrega} </li> <lism> ${prestamo.multa} </lism> </lis>`
    ).join('');
    document.getElementById('ContAdeudo').innerHTML = `<ul>${listaprestamo}</ul>`;
  })
    .catch(error => console.error('ERROR!!!!!!:', error));