// data/jsonStoreSync.js
// CRUD síncrono y básico sobre un archivo JSON.
const fs = require('fs');
const path = require('path');

function crearStore(nombreArchivo) {
  const ruta = path.join(__dirname, nombreArchivo);

  function leer() {
    if (!fs.existsSync(ruta)) return [];
    return JSON.parse(fs.readFileSync(ruta, 'utf-8'));
  }

  function guardar(datos) {
    fs.writeFileSync(ruta, JSON.stringify(datos, null, 2), 'utf-8');
  }

  // READ (todos)
  function getAll() {
    return leer();
  }

  // READ (uno)
  function getById(id) {
    return leer().find((item) => item.id === Number(id)) || null;
  }

  // Valores únicos de un campo (devuelve un Set), p. ej. getDistinct('estilo')
  function getDistinct(campo) {
    return new Set(leer().map((item) => item[campo]));
  }

  // CREATE
  function create(nuevo) {
    const datos = leer();
    const id = datos.length ? Math.max(...datos.map((i) => i.id)) + 1 : 1;
    const item = { id, ...nuevo };
    datos.push(item);
    guardar(datos);
    return item;
  }

  // UPDATE
  function update(id, cambios) {
    const datos = leer();
    const i = datos.findIndex((item) => item.id === Number(id));
    if (i === -1) return null;
    datos[i] = { ...datos[i], ...cambios, id: datos[i].id };
    guardar(datos);
    return datos[i];
  }

  // DELETE
  function remove(id) {
    const datos = leer();
    const filtrados = datos.filter((item) => item.id !== Number(id));
    if (filtrados.length === datos.length) return false;
    guardar(filtrados);
    return true;
  }

  return { getAll, getById, getDistinct, create, update, remove };
}

module.exports = { crearStore };

/* ---------- Ejemplo de uso ----------

// data/posts.js
const { crearStore } = require('./jsonStoreSync');
module.exports = crearStore('posts.json');

// app.js
const posts = require('./data/posts');

app.get('/', (req, res) => {
  res.render('index', { posts: posts.getAll() });
});

app.post('/carrito/add/:id', (req, res) => {
  const post = posts.getById(req.params.id);
  if (!post) return res.status(404).send('Producto no encontrado');
  req.session.carrito = req.session.carrito || [];
  req.session.carrito.push({ id: post.id, cantidad: 1 });
  res.redirect('/carrito');
});
*/
