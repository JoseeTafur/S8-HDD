const calculadoraService = require('../service/calculoService')

exports.calcular = (req, res) => {

    try {

    const {expresion} = req.body;

    const partes = expresion.match(/(\d+)\s*([\+\-\*\/\^])\s*(\d+)/);

    if (!partes){
        return res.status(400).json({status: "error", message: "Formato no válido"});
    }

    const NumA = Number(partes[1]);
    const simbolo = partes[2];
    const NumB = Number(partes[3]);

    const Operadores = {
        '+': 'sumar',
        '-': 'restar',
        '*': 'multiplicar',
        'x': 'multiplicar',
        '/': 'dividir',
        '^': 'potencia'
    }

    const operacionFinal = Operadores[simbolo];

    const resultado = calculadoraService.operacionMatematica(
        NumA,
        NumB,
        operacionFinal
    );

    //enviamos respuesta
    res.json({status: "success", resultado});

    } catch (error){
        console.log(error);
        res.status(500).json({status:"error", message:"Algo salió mal..."});
    }
};

// JSON = {"NumA": 20, "NumB": 10, "operacion": sumar}