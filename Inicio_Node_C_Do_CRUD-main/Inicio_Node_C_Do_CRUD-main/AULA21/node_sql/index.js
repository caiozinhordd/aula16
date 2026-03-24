const express = require('express');
const exphbs = require('express-handlebars');
const mysql = require('mysql2');
const path = require('path');

const app = express();

// FORM
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// HANDLEBARS
app.engine('handlebars', exphbs.engine());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// STATIC
app.use(express.static('public'));

// MYSQL
const conn = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'teste34',
});

// ROTAS

app.get('/', (req, res) => {
  res.render('home');
});

app.get('/teste', (req, res) => {
  const sql = "SELECT * FROM teste";

  conn.query(sql, (err, data) => {
    if (err) {
      console.log(err);
      return;
    }

    res.render('teste', { teste: data });
  });
});

app.post('/teste/insertteste', (req, res) => {
  const nome = req.body.nome;
  const email = req.body.email;

  const sql = `INSERT INTO teste (nome, email) VALUES ('${nome}', '${email}')`;

  conn.query(sql, (err) => {
    if (err) console.log(err);
    res.redirect('/teste');
  });
});

// SERVIDOR
conn.connect(err => {
  if (err) {
    console.log(err);
    return;
  }

  console.log('Conectado ao MySQL');

  app.listen(3000, () => {
    console.log('http://localhost:3000');
  });
});