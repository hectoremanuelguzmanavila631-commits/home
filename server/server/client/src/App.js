import React, { useState, useEffect } from 'react';

function InventoryApp() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    // Actividad 1: Conectando con el Back-end
    fetch('http://localhost:5000/api/inventory')
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error("Error de integración:", err)); // Actividad 2: Debugging
  }, []);

  return (
    <div>
      <h1>InventoryHub Dashboard</h1>
      <ul>
        {items.map(item => (
          <li key={item.id}>{item.name} - Stock: {item.stock}</li>
        ))}
      </ul>
    </div>
  );
}

export default InventoryApp;
