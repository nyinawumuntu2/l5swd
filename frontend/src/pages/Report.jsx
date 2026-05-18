import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';

export default function Report() {
  const [payments, setPayments] = useState([]);
  const [records, setRecords] = useState([]);
  const [cars, setCars] = useState([]);
  const [slots, setSlots] = useState([]);
  const token = localStorage.getItem('token');

  const loadReportData = async () => {
    try {
      const headers = { 'Authorization': `Bearer ${token}` };
      
      const pRes = await fetch('http://localhost:5000/api/payments', { headers });
      const rRes = await fetch('http://localhost:5000/api/records', { headers });
      const cRes = await fetch('http://localhost:5000/api/cars', { headers });
      const sRes = await fetch('http://localhost:5000/api/slots', { headers });

      const pData = await pRes.json();
      const rData = await rRes.json();
      const cData = await cRes.json();
      const sData = await sRes.json();

      if (Array.isArray(pData)) setPayments(pData);
      if (Array.isArray(rData)) setRecords(rData);
      if (Array.isArray(cData)) setCars(cData);
      if (Array.isArray(sData)) setSlots(sData);
    } catch (err) {
      console.error("Error fetching report data:", err);
    }
  };

  useEffect(() => {
    loadReportData();
  }, []);

  // Kubara amakoranyamirongo (Calculations)
  const totalRevenue = payments.reduce((sum, item) => sum + (item.amountPaid || 0), 0);
  const totalCars = cars.length;
  const totalSlots = slots.length;
  const activeSessions = records.filter(r => !r.exitTime).length;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{ display: 'flex', background: '#f8f9fa', minHeight: '100vh' }}>
      <Sidebar />
      
      <div style={{ marginLeft: '270px', padding: '40px', flexGrow: 1, fontFamily: 'sans-serif' }} className="printable-content">
        <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h1 style={{ color: '#2c3e50', margin: 0 }}>System Management Report</h1>
            <p style={{ color: '#7f8c8d', marginTop: '5px' }}>Overview and summaries of the parking application</p>
          </div>
          <button 
            onClick={handlePrint}
            style={{ background: '#34495e', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer', height: 'fit-content' }}
          >
            🖨️ Print / Save as PDF
          </button>
        </div>

        {/* Amakadi y'Ibarurishamibare (Summary Cards) */}
        <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', flex: 1, boxShadow: '0 2px 5px rgba(0,0,0,0.05)', borderLeft: '5px solid #2ecc71' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#7f8c8d' }}>Total Revenue</h3>
            <h2 style={{ margin: 0, color: '#2cc71' }}>${totalRevenue.toFixed(2)}</h2>
          </div>
          
          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', flex: 1, boxShadow: '0 2px 5px rgba(0,0,0,0.05)', borderLeft: '5px solid #3498db' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#7f8c8d' }}>Registered Cars</h3>
            <h2 style={{ margin: 0, color: '#2c3e50' }}>{totalCars} Cars</h2>
          </div>

          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', flex: 1, boxShadow: '0 2px 5px rgba(0,0,0,0.05)', borderLeft: '5px solid #e67e22' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#7f8c8d' }}>Total Parking Slots</h3>
            <h2 style={{ margin: 0, color: '#2c3e50' }}>{totalSlots} Slots</h2>
          </div>

          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', flex: 1, boxShadow: '0 2px 5px rgba(0,0,0,0.05)', borderLeft: '5px solid #9b59b6' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#7f8c8d' }}>Currently Parked</h3>
            <h2 style={{ margin: 0, color: '#2c3e50' }}>{activeSessions} Active</h2>
          </div>
        </div>

        {/* Imbonerahamwe y'Incamake y'Ubwishihe (Recent Financial Transactions) */}
        <div style={{ background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '15px', marginTop: 0 }}>Recent Payments Log</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#f2f4f4', borderBottom: '2px solid #bdc3c7' }}>
                <th style={{ padding: '12px' }}>Date</th>
                <th style={{ padding: '12px' }}>Car Plate Number</th>
                <th style={{ padding: '12px' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr>
                  <td colSpan="3" style={{ padding: '20px', textAlign: 'center', color: '#95a5a6' }}>No recent payments data found.</td>
                </tr>
              ) : (
                payments.slice(0, 10).map(pay => (
                  <tr key={pay._id} style={{ borderBottom: '1px solid #ecf0f1' }}>
                    <td style={{ padding: '12px' }}>{new Date(pay.paymentDate).toLocaleDateString()}</td>
                    <td style={{ padding: '12px', fontWeight: 'bold' }}>{pay.recordId?.carId?.plateNumber || 'N/A'}</td>
                    <td style={{ padding: '12px', color: '#2ecc71', fontWeight: 'bold' }}>${pay.amountPaid?.toFixed(2)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}