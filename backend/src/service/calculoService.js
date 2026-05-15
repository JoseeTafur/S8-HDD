exports.operacionMatematica = (a, b, tipo) => {
    console.log("DEBUG: El tipo recibido es ->", tipo);
    switch (tipo){
        case 'sumar':
            return a + b;
        case 'restar':
            return a - b;
        case 'multiplicar':
            return a * b;
        case 'dividir':
            if (b===0) {
                return "No es divisible entre 0";
            } else {
                const division = a / b;
                return Number(division.toFixed(2));
            };
        case 'potencia':
            return Math.pow(a,b);
        default: return "Operación seleccionada no válida.";
    } 
}