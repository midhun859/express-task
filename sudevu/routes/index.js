var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'salu' });
});
router.get('/helloworld', function(req, res, next) {
  res.render('helloworld', { title: 'gokku' });
});

module.exports = router;
