


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dashboard from './Dashboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [data, setData] = useState([]); 
  const [filter, setFilter] = useState('All');

useEffect(() => {
  const dummyData = [
    { month: 'Jan', revenue: 4500, users: 1200, sales: 300, category: 'Electronics' },
    { month: 'Feb', revenue: 5200, users: 1500, sales: 450, category: 'Clothing' },
    { month: 'Mar', revenue: 4800, users: 1100, sales: 320, category: 'Electronics' },
    { month: 'Apr', revenue: 6100, users: 1800, sales: 500, category: 'Home' },
    { month: 'May', revenue: 5500, users: 2000, sales: 480, category: 'Clothing' },
    { month: 'Jun', revenue: 5900, users: 2100, sales: 510, category: 'Electronics' },
  ];
  setData(dummyData); 
}, []); 

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/data');
        setData(res.data);
      } catch (err) {
        console.error("Data fetch error:", err);
      }
    };
    if (isLoggedIn) fetchData();
  }, [isLoggedIn]);

  const filteredData = filter === 'All' 
    ? data 
    : data.filter(item => item.category === filter);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f3f4f6' }}>
        <form onSubmit={handleLogin} style={{ background: 'white', padding: '40px', borderRadius: '20px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', width: '350px' }}>
          <h2 style={{ textAlign: 'center', color: '#1e3a8a', marginBottom: '20px' }}>AnantNetra Login</h2>
          <input type="email" placeholder="Email" required style={{ width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
          <input type="password" placeholder="Password" required style={{ width: '100%', padding: '12px', marginBottom: '20px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
          <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Login</button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ padding: '30px', backgroundColor: '#f8fafc', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#1e3a8a', margin: 0 }}>AnantNetra Dashboard</h1>
        <button onClick={() => setIsLoggedIn(false)} style={{ padding: '8px 15px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Logout</button>
      </div>

      <div style={{ marginBottom: '30px', background: 'white', padding: '15px', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <label style={{ fontWeight: 'bold', marginRight: '10px' }}>Select Category:</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ padding: '8px', borderRadius: '5px', border: '1px solid #cbd5e1' }}>
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Home">Home</option>
        </select>
      </div>

      <Dashboard data={filteredData} />
    </div>
  );
}

export default App;