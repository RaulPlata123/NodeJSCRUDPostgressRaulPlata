fetch('/sesion')
      .then(res => res.json())
      .then(data => {
          document.getElementById('perfil').textContent = "Admin";
      });

fetch('/verprofesores')
    .then(response => response.json())
    .then(data => {
    const listaAlumnos = data.map(
      profesor => `<lis ><lim> ${profesor.codigo} </lim> <li> ${profesor.nombrepila} </li> <li> ${profesor.apellidop} </li> <li> ${profesor.apellidom} </li> <lism> ${profesor.genero} </lism> <lism> ${profesor.departamento} </lism> <libg> ${profesor.correo} </libg> <li> ${profesor.telefono} </li> <libg> ${profesor.direccion} </libg> <li> ${profesor.colonia} </li> <lism> ${profesor.codigop} </lism> <li> ${profesor.fechanacimiento} </li> <li> ${profesor.fechacontratacion} </li> </lis>`
    ).join('');
    document.getElementById('listaAlumnosID').innerHTML = `<ul>${listaAlumnos}</ul>`;
  })
    .catch(error => console.error('ERROR!!!!!!:', error));