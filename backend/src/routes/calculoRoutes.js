const express = require('express');
const router = express.Router();
const CalculadoraController = require('../controller/calculoController');

router.post('/operar', CalculadoraController.calcular);

module.exports = router;