fetch('/sesion')
      .then(res => res.json())
      .then(data => {
          document.getElementById('perfil').textContent = "Admin";
      });

fetch('/verlibros')
    .then(response => response.json())
    .then(data => {
    const listaAlumnos = data.map(
      libro => `<lis ><lim> ${libro.isbn} </lim> <libg> ${libro.titulo} </libg> <libg> ${libro.autor} </libg> <libg> ${libro.editorial} </libg> <li> ${libro.aniopublicacion} </li> <lim> ${libro.numejemplar} </lim>  </lis>`
    ).join('');
    document.getElementById('listaAlumnosID').innerHTML = `<ul>${listaAlumnos}</ul>`;
  })
    .catch(error => console.error('ERROR!!!!!!:', error));