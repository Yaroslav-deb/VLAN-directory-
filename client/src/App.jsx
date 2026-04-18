import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [vlans, setVlans] = useState([]);
  const [number, setNumber] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const API_URL = 'http://localhost:5000/vlans';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Помилка завантаження');
        const data = await response.json();
        setVlans(data);
      } catch (err) {
        console.error("Fetch error:", err);
        setError('Сервер не відповідає. Запустіть сервер на порту 5000.');
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ number: parseInt(number), description }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Помилка валідації (1-4094)');
      }

      const newNode = await response.json();
      setVlans((prev) => [...prev, newNode]);
      setNumber('');
      setDescription('');
    } catch (err) {
      console.error("Submit error:", err);
      setError(err.message);
    }
  };

  return (
    <div className="app-container">
      <h1>Довідник VLAN</h1>
      
      <form onSubmit={handleSubmit} className="vlan-form">
        <input 
          type="number" 
          placeholder="VLAN ID (1-4094)" 
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          required
        />
        <input 
          type="text" 
          placeholder="Опис (WiFi, Office...)" 
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <button type="submit">Додати</button>
      </form>

      {error && <p className="error-box">{error}</p>}

      <table className="vlan-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>VLAN ID</th>
            <th>Опис</th>
          </tr>
        </thead>
        <tbody>
          {vlans.map(v => (
            <tr key={v.id}>
              <td>{v.id}</td>
              <td><strong>{v.number}</strong></td>
              <td>{v.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;