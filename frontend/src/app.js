import React, { useState } from 'react';
import axios from 'axios';

// En producción, esto debería ser la URL de tu Ingress o LoadBalancer
// Para prueba local con port-forward, usa localhost
const ORDER_API_URL = 'http://localhost:8080/buy'; 

function App() {
  const [status, setStatus] = useState('');

  const comprar = async () => {
    setStatus('Procesando...');
    try {
      // Enviamos un pedido de prueba
      const response = await axios.post(ORDER_API_URL, {
        id: Math.floor(Math.random() * 1000),
        item: "Curso Kubernetes",
        price: 50
      });
      setStatus(`Respuesta del Backend: ${response.data.status}`);
    } catch (error) {
      console.error(error);
      setStatus('Error al conectar con el servidor (Revisa si hiciste port-forward)');
    }
  };

  return (
    <div style={{ padding: '50px', fontFamily: 'Arial' }}>
      <h1>Tienda Cloud Native ☁️</h1>
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', maxWidth: '300px' }}>
        <h3>Producto: Curso DevOps</h3>
        <p>Precio: $50.00</p>
        <button 
          onClick={comprar}
          style={{ background: '#0070f3', color: 'white', border: 'none', padding: '10px 20px', cursor: 'pointer', borderRadius: '4px' }}
        >
          Comprar Ahora
        </button>
      </div>
      <p style={{ marginTop: '20px', color: status.includes('Error') ? 'red' : 'green' }}>
        {status}
      </p>
    </div>
  );
}

export default App;