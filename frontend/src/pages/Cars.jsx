import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [form, setForm] = useState({ plateNumber: '', driverName: '', phoneNumber: '' });
  const token = localStorage.getItem('token');

  const fetchCars = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/cars', { 
        headers: { 'Authorization': `Bearer ${token}` } 
      });
      const data = await res.json();
      if (Array.isArray(data)) setCars(data);
    } catch (err) { 
      console.error(err); 
    }
  };

  const handleRegisterCar = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/cars', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        setForm({ plateNumber: '', driverName: '', phoneNumber: '' });
        fetchCars();
      } else { 
        alert("Failed to register car."); 
      }
    } catch (err) { 
      console.error(err); 
    }
  };

  useEffect(() => { 
    fetchCars(); 
  }, []);

  return (
    <div style={{ display: 'flex', background: '#f8f9fa', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ marginLeft: '270px', padding: '40px', flexGrow: 1, fontFamily: 'sans-serif' }}>
        <h1 style={{ color: '#2c3e50' }}>Car Registry</h1>

        <form onSubmit={handleRegisterCar} style={{ background: '#fff', padding: '20px', borderRadius: '8px', display: 'flex', gap: '15px', marginBottom: '30px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          <input type="text" placeholder="Plate Number" value={form.plateNumber} onChange={e => setForm({...form, plateNumber: e.target.value})} style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', flex: 1 }} required />
          <input type="text" placeholder="Driver's Name" value={form.driverName} onChange={e => setForm({...form, driverName: e.target.value})} style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', flex: 1 }} required />
          <input type="text" placeholder="Phone Number" value={form.phoneNumber} onChange={e => setForm({...form, phoneNumber: e.target.value})} style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', flex: 1 }} required />
          <button type="submit" style={{ background: '#3498db', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>Register</button>
        </form>

        <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#f2f4f4', borderBottom: '2px solid #bdc3c7' }}>
                <th style={{ padding: '12px' }}>Plate Number</th>
                <th style={{ padding: '12px' }}>Driver Name</th>
                <th style={{ padding: '12px' }}>Phone Number</th>
              </tr>
            </thead>
            <tbody>
              {cars.map(car => (
                <tr key={car._id} style={{ borderBottom: '1px solid #ecf0f1' }}>
                  <td style={{ padding: '12px', fontWeight: 'bold' }}>{car.plateNumber}</td>
                  <td style={{ padding: '12px' }}>{car.driverName}</td>
                  <td style={{ padding: '12px' }}>{car.phoneNumber}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Cars;