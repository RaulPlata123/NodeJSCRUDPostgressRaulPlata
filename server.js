// ALUMNO: Raul David Plata Oropeza
// Materia : Bases de datos
//Ciclo : 2025V
//Carrera : ICOM

const express = require('express');

const { Pool } = require('pg');
const path = require('path');
const bodyParser = require('body-parser');
const session =require('express-session');

const app = express();
const port = 3000;

app.use(session({
secret:'no se xd',
resave:false,
saveUninitialized:false
}));

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'biblioteca',
  password: '220469le',
  port: 5432 
});

app.use(express.static(path.join('')));

app.use(bodyParser.urlencoded({ extended: false }));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '', 'index.html'));
});

app.get('/sesion', (req,res) => {
  res.json({usuario: req.session.usuario});
});

app.post('/login', async (req, res) => {
  const { usuario,contrasena } = req.body; 

  try {
    const result = await pool.query(
      "SELECT * FROM usuario WHERE usuario = $1 AND contrasena = $2",
      [usuario,contrasena]
    );

    if (result.rows.length === 0) {
      res.send("Credenciales invalidas");
      Console.log("No coincide")
    }

    req.session.usuario = result.rows[0].usuario;
    if(req.session.usuario === "Admin")
    {
        res.redirect("/landinAdmin.html");
    }

    else
    {
      res.redirect("/landinUser.html");
    }


  } catch (err) {
    console.error(err);
    res.status(500).send("Error al consultar la base de datos.");
  }
});

app.get('/sesion', (req,res) => {
  res.json({usuario: req.session.usuario});
});

app.post('/alumnopp', async (req, res) => {
  const { codigo,nombrePila,apellidoP,apellidoM,correo,carrera,direccion,telefono,genero,fechaNacimiento,codigop,colonia  } = req.body; 

  try {
    const result = await pool.query(
      "INSERT INTO alumno (codigo,nombrePila,apellidoP,apellidoM,correo,carrera,direccion,telefono,genero,fechaNacimiento,codigop,colonia) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)",
      [codigo,nombrePila,apellidoP,apellidoM,correo,carrera,direccion,telefono,genero,fechaNacimiento,codigop,colonia]
    );
    res.redirect("/alumnosEdit.html");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al consultar la base de datos.");
  }
});

app.get('/verAlumnos', (req, res) => {
  const query = 'SELECT * FROM alumno;';

  pool.query(query, (error, result) => {
    if (error) {
      console.error('ERROR! de server:', error);
      res.status(500).send('Ocurrio un error al consultar la base de datos.');
    } else {
      const alumnos = result.rows;
      res.json(alumnos);
    }
  });
});

app.post('/profesorpp', async (req, res) => {
  const { codigo,nombrePila,apellidoP,apellidoM,correo,departamento,direccion,telefono,genero,fechaNacimiento,codigop,colonia  } = req.body; 

  try {
    const result = await pool.query(
      "INSERT INTO profesor (codigo,nombrePila,apellidoP,apellidoM,correo,departamento,direccion,telefono,genero,fechaNacimiento,codigop,colonia) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)",
      [codigo,nombrePila,apellidoP,apellidoM,correo,departamento,direccion,telefono,genero,fechaNacimiento,codigop,colonia]
    );
    res.redirect("/profesoresEdit.html");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al consultar la base de datos.");
  }
});

app.get('/verprofesores', (req, res) => {
  const query = 'SELECT * FROM profesor;';

  pool.query(query, (error, result) => {
    if (error) {
      console.error('ERROR! de server:', error);
      res.status(500).send('Ocurrio un error al consultar la base de datos.');
    } else {
      const profesores = result.rows;
      res.json(profesores);
    }
  });
});

app.post('/libropp', async (req, res) => {
  const { isbn,titulo,autor,editorial,aniopublicacion,numejemplar  } = req.body; 

  try {
    const result = await pool.query(
      "INSERT INTO libro (isbn,titulo,autor,editorial,aniopublicacion,numejemplar) VALUES ($1,$2,$3,$4,$5,$6)",
      [isbn,titulo,autor,editorial,aniopublicacion,numejemplar]
    );
    res.redirect("/librosEdit.html");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al consultar la base de datos.");
  }
});

app.get('/verlibros', (req, res) => {
  const query = 'SELECT * FROM libro;';

  pool.query(query, (error, result) => {
    if (error) {
      console.error('ERROR! de server:', error);
      res.status(500).send('Ocurrio un error al consultar la base de datos.');
    } else {
      const libros = result.rows;
      res.json(libros);
    }
  });
});

app.post('/prestamopp', async (req, res) => {
  let { id_solicitante_alumno,id_libro,fecha_prestamo,fecha_limite_entrega,fecha_entrega,multa,nombre,apellidop,apellidom,id_solicitante_profesor  } = req.body; 
  if(id_solicitante_alumno == ''){
    id_solicitante_alumno = null;
  }
  else if(id_solicitante_profesor == ''){
    id_solicitante_profesor = null;
  }
  else if(multa == ''){
    multa = null;
  }

  try {
    const result = await pool.query(
      "INSERT INTO prestamo (id_solicitante_alumno,id_libro,fecha_prestamo,fecha_limite_entrega,fecha_entrega,multa,nombre,apellidop,apellidom,id_solicitante_profesor) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)",
      [id_solicitante_alumno,id_libro,fecha_prestamo,fecha_limite_entrega,fecha_entrega,multa,nombre,apellidop,apellidom,id_solicitante_profesor]
    );
    res.redirect("/prestamosEdit.html");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al consultar la base de datos.");
  }
});

app.get('/verprestamo', (req, res) => {
  const query = 'SELECT * FROM prestamo;';

  pool.query(query, (error, result) => {
    if (error) {
      console.error('ERROR! de server:', error);
      res.status(500).send('Ocurrio un error al consultar la base de datos.');
    } else {
      const prestamos = result.rows;
      res.json(prestamos);
    }
  });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});