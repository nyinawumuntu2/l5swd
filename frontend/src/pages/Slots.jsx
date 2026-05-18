import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { PlusCircle, Layers } from 'lucide-react';

const Slots = () => {
  const [slots, setSlots] = useState([]);
  const [slotNumber, setSlotNumber] = useState('');
  const token = localStorage.getItem('token');

  const fetchSlots = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/slots', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setSlots(data);
    } catch (err) { console.error(err); }
  };

  const handleAddSlot = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/slots', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ slotNumber, slotStatus: 'available' })
      });
      if (res.ok) {
        setSlotNumber('');
        fetchSlots();
      } else { alert("Slot already exists or error occurred."); }
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchSlots(); }, []);

  return (
    <div style={{ display: 'flex', background: '#f8f9fa', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ marginLeft: '270px', padding: '40px', flexGrow: 1, fontFamily: 'sans-serif' }}>
        <h1 style={{ color: '#2c3e50' }}>Parking Slots</h1>
        
        {/* Form to Add Slot */}
        <form onSubmit={handleAddSlot} style={{ background: '#fff', padding: '20px', borderRadius: '8px', display: 'flex', gap: '15px', marginBottom: '30px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          <input type="text" placeholder="Slot Number (e.g., A-101)" value={slotNumber} onChange={e => setSlotNumber(e.target.value)} style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', flex: 1 }} required />
          <button type="submit" style={{ background: '#2ecc71', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', fontWeight: 'bold' }}><PlusCircle size={18}/> Add Slot</button>
        </form>

        {/* Grid Grid displaying slots */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '20px' }}>
          {slots.map(slot => (
            <div key={slot._id} style={{ background: '#fff', padding: '20px', borderRadius: '8px', textAlign: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', borderTop: `4px solid ${slot.slotStatus === 'available' ? '#2ecc71' : '#e74c3c'}` }}>
              <Layers size={24} color={slot.slotStatus === 'available' ? '#2ecc71' : '#e74c3c'} style={{ marginBottom: '10px' }} />
              <h3 style={{ margin: '0 0 5px 0' }}>{slot.slotNumber}</h3>
              <span style={{ fontSize: '12px', textTransform: 'uppercase', color: slot.slotStatus === 'available' ? '#2ecc71' : '#e74c3c', fontWeight: 'bold' }}>{slot.slotStatus}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Slots;