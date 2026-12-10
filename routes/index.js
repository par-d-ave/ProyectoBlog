var express = require('express');
var createError = require('http-errors');
var router = express.Router();
var posts = require('../data/posts');

router.get('/', function (req, res, next) {
  res.render('index', { title: 'Inicio', posts: posts.getAll() });
});

module.exports = router;