import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';

const Records = () => {
  const [records, setRecords] = useState([]);
  const [cars, setCars] = useState([]);
  const [slots, setSlots] = useState([]);
  const [selectedCar, setSelectedCar] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const token = localStorage.getItem('token');

  const loadData = async () => {
    try {
      const headers = { 'Authorization': `Bearer ${token}` };
      const rRes = await fetch('http://localhost:5000/api/records', { headers });
      const cRes = await fetch('http://localhost:5000/api/cars', { headers });
      const sRes = await fetch('http://localhost:5000/api/slots', { headers });
      
      const rData = await rRes.json();
      const cData = await cRes.json();
      const sData = await sRes.json();
      
      if (Array.isArray(rData)) setRecords(rData);
      if (Array.isArray(cData)) setCars(cData);
      if (Array.isArray(sData)) setSlots(sData.filter(s => s.slotStatus === 'available'));
    } catch (err) {
      console.error(err);
    }
  };

  const handleCheckIn = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ carId: selectedCar, slotId: selectedSlot })
      });
      if (res.ok) { 
        loadData(); 
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { 
    loadData(); 
  }, []);

  return (
    <div style={{ display: 'flex', background: '#f8f9fa', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ marginLeft: '270px', padding: '40px', flexGrow: 1, fontFamily: 'sans-serif' }}>
        <h1 style={{ color: '#2c3e50' }}>Parking Check-In/Out Records</h1>

        <form onSubmit={handleCheckIn} style={{ background: '#fff', padding: '20px', borderRadius: '8px', display: 'flex', gap: '15px', marginBottom: '30px' }}>
          <select onChange={e => setSelectedCar(e.target.value)} style={{ padding: '10px', flex: 1 }} required>
            <option value="">-- Select Car --</option>
            {cars.map(c => <option key={c._id} value={c._id}>{c.plateNumber} ({c.driverName})</option>)}
          </select>
          <select onChange={e => setSelectedSlot(e.target.value)} style={{ padding: '10px', flex: 1 }} required>
            <option value="">-- Select Available Slot --</option>
            {slots.map(s => <option key={s._id} value={s._id}>{s.slotNumber}</option>)}
          </select>
          <button type="submit" style={{ background: '#e67e22', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', fontWeight: 'bold' }}>Check In Car</button>
        </form>

        <div style={{ background: '#fff', padding: '20px', borderRadius: '8px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#f2f4f4', borderBottom: '2px solid #bdc3c7' }}>
                <th style={{ padding: '12px' }}>Car Plate</th>
                <th style={{ padding: '12px' }}>Slot</th>
                <th style={{ padding: '12px' }}>Entry Time</th>
                <th style={{ padding: '12px' }}>Exit Time</th>
              </tr>
            </thead>
            <tbody>
              {records.map(rec => (
                <tr key={rec._id} style={{ borderBottom: '1px solid #ecf0f1' }}>
                  <td style={{ padding: '12px' }}>{rec.carId?.plateNumber || 'N/A'}</td>
                  <td style={{ padding: '12px' }}>Slot {rec.slotId?.slotNumber || 'N/A'}</td>
                  <td style={{ padding: '12px' }}>{new Date(rec.entryTime).toLocaleString()}</td>
                  <td style={{ padding: '12px' }}>{rec.exitTime ? new Date(rec.exitTime).toLocaleString() : 'Parked Active'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Records;