const express = require('express');
const cors = require('cors');
const app = express();
const calculadoraRoutes = require('./src/routes/calculoRoutes');

//Aplicamos middleware para que el servidor entienda el json
app.use(express.json());
app.use(cors());

//las rutas empezarán con api
app.use('/api', calculadoraRoutes);

//Encender server
const PORT = 3000;
app.listen(PORT, ()=> {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
