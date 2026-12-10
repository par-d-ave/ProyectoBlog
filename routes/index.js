var express = require('express');
var createError = require('http-errors');
var router = express.Router();
var posts = require('../data/posts');

router.get('/', function (req, res, next) {
  res.render('index', { title: 'Inicio', posts: posts.getAll() });
});

router.get('/detalle/:id', function (req, res, next) {
  const post = posts.getById(req.params.id);
  if (!post) {
    return next(createError(404, 'El post solicitado no existe'));
  }
  res.render('detalle', { title: post.titulo, post });
});

router.get('/categoria/:cat', function (req, res, next) {
  const cat = req.params.cat;
  const lista = posts.getAll().filter(function (p) {
    return p.categoria === cat;
  });
  if (lista.length === 0) {
    return next(createError(404, 'La categoria "' + cat + '" no existe'));
  }
  res.render('categoria', { title: cat, categoria: cat, posts: lista });
});

module.exports = router;