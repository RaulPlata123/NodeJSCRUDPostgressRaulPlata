fetch('/sesion')
      .then(res => res.json())
      .then(data => {
          document.getElementById('perfil').textContent = "Admin";
      });

fetch('/verAlumnos')
    .then(response => response.json())
    .then(data => {
    const listaAlumnos = data.map(
      alumno => `<lis ><lim> ${alumno.codigo} </lim> <li> ${alumno.nombrepila} </li> <li> ${alumno.apellidop} </li> <li> ${alumno.apellidom} </li> <lism> ${alumno.genero} </lism> <lism> ${alumno.carrera} </lism> <libg> ${alumno.correo} </libg> <li> ${alumno.telefono} </li> <libg> ${alumno.direccion} </libg> <li> ${alumno.colonia} </li> <lism> ${alumno.codigop} </lism> <li> ${alumno.fechanacimiento} </li> </lis>`
    ).join('');
    document.getElementById('listaAlumnosID').innerHTML = `<ul>${listaAlumnos}</ul>`;
  })
    .catch(error => console.error('ERROR!!!!!!:', error));