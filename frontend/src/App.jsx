import react, {useState} from 'react';
import './App.css';

const calculadora = () => {

  //Asignamos variables
  const [busqueda, setBusqueda]= useState('');
  const [resultado, setResultado]= useState(null);

  //Función que conecta con el servidor
  const ejecutarOperacion = async (e) => {

    if (/[a-zA-Z]/.test(busqueda)) {
    console.log("No funcionó: se detectaron letras");
    setResultado("Error: No uses letras"); 
    return;
}

    if(e.key === 'Enter' || e.type === 'click'){

    const response = await fetch('http://localhost:3000/api/operar', {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify({
        expresion: busqueda
      })
    });

  const data = await response.json();
    setResultado(data.resultado);
  };
};

  return (
  <div className="calculator-container">
    <div className="calculator-card">
      <h2>Mi calculadora chévere</h2>
      
      <input
      type="text"
      inputMode="decimal"
      value={busqueda}
      onChange={(e) => setBusqueda(e.target.value)}
      placeholder="Ej: 10 + 5"
      />

      <div className="button-grid">
        <button onClick={ejecutarOperacion}>Calcular</button>
      </div>

      {resultado !== null && (
        <div className="result-display">
          <h3>Resultado: {resultado}</h3>
        </div>
      )}
    </div>
  </div>
);
};
export default calculadora;