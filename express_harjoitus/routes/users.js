var express = require('express');
var router = express.Router();
//Middleware-funktio
router.use(function(req, res, next) {
    console.log('Middleware toimii!');
    next();
});
//GET-metodi
router.get('/', function(req, res) {
    res.send('GET-metodi toimii!');
});
//GET-metodi yhdellä parametrilla
router.get('/:id', function(req, res) {
    res.send('Käyttäjän ID on ' + req.params.id);
});
//GET-metodi kahdella parametrilla
router.get('/:etunimi/:sukunimi', function(req, res) {
    res.send('Nimi on ' + req.params.etunimi + ' ' + req.params.sukunimi);
});
//POST-metodi
router.post('/', function(req, res) {
    res.send('POST-pyyntö vastaanotettu!');
});
module.exports = router;