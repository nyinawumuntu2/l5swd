import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';

function Payments() {
  const [payments, setPayments] = useState([]);
  const [records, setRecords] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState('');
  const [amount, setAmount] = useState('');
  const token = localStorage.getItem('token');

  const loadPayments = async () => {
    try {
      const headers = { 'Authorization': `Bearer ${token}` };
      const pRes = await fetch('http://localhost:5000/api/payments', { headers });
      const rRes = await fetch('http://localhost:5000/api/records', { headers });
      
      const pData = await pRes.json();
      const rData = await rRes.json();
      
      if (Array.isArray(pData)) setPayments(pData);
      if (Array.isArray(rData)) setRecords(rData);
    } catch (err) {
      console.error(err);
    }
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/payments', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json', 
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ 
          recordId: selectedRecord, 
          amountPaid: Number(amount) 
        })
      });
      
      if (res.ok) {
        setAmount('');
        setSelectedRecord('');
        loadPayments();
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadPayments();
  }, []);

  return (
    <div style={{ display: 'flex', background: '#f8f9fa', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ marginLeft: '270px', padding: '40px', flexGrow: 1, fontFamily: 'sans-serif' }}>
        <h1 style={{ color: '#2c3e50' }}>Payments Ledger</h1>
        
        <form onSubmit={handlePayment} style={{ background: '#fff', padding: '20px', borderRadius: '8px', display: 'flex', gap: '15px', marginBottom: '30px' }}>
          <select value={selectedRecord} onChange={e => setSelectedRecord(e.target.value)} style={{ padding: '10px', flex: 1 }} required>
            <option value="">-- Select Record Session --</option>
            {records.map(r => (
              <option key={r._id} value={r._id}>
                {r.carId?.plateNumber || 'Car'} (Slot {r.slotId?.slotNumber || 'N/A'})
              </option>
            ))}
          </select>
          <input type="number" placeholder="Amount ($)" value={amount} onChange={e => setAmount(e.target.value)} style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', width: '150px' }} required />
          <button type="submit" style={{ background: '#2ecc71', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>Collect</button>
        </form>

        <div style={{ background: '#fff', padding: '20px', borderRadius: '8px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#f2f4f4', borderBottom: '2px solid #bdc3c7' }}>
                <th style={{ padding: '12px' }}>Payment Date</th>
                <th style={{ padding: '12px' }}>Car Plate</th>
                <th style={{ padding: '12px' }}>Amount Paid</th>
              </tr>
            </thead>
            <tbody>
              {payments.map(pay => (
                <tr key={pay._id} style={{ borderBottom: '1px solid #ecf0f1' }}>
                  <td style={{ padding: '12px' }}>{new Date(pay.paymentDate).toLocaleString()}</td>
                  <td style={{ padding: '12px' }}>{pay.recordId?.carId?.plateNumber || 'N/A'}</td>
                  <td style={{ padding: '12px', color: '#2ecc71', fontWeight: 'bold' }}>${pay.amountPaid?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Payments;