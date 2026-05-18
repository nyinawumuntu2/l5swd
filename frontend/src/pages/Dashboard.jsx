import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { DollarSign, ClipboardList, ShieldCheck } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({ totalRecords: 0, totalRevenue: 0 });

  useEffect(() => {
    fetch('http://localhost:5000/api/records/report', {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    })
      .then(res => res.json())
      .then(data => setStats({ totalRecords: data.totalRecords, totalRevenue: data.totalRevenue }))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ display: 'flex', background: '#f8f9fa', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ marginLeft: '270px', padding: '40px', flexGrow: 1, fontFamily: 'sans-serif' }}>
        <h1 style={{ color: '#2c3e50', margin: 0 }}>System Dashboard</h1>
        <p style={{ color: '#7f8c8d', marginTop: '5px' }}>Welcome to Parking Space Sales Management System</p>
        
        <div style={{ display: 'flex', gap: '25px', marginTop: '30px' }}>
          <div style={{ background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', flex: 1, display: 'flex', alignItems: 'center', gap: '20px', borderLeft: '5px solid #3498db' }}>
            <div style={{ background: '#e8f4fd', padding: '15px', borderRadius: '50%', color: '#3498db' }}><ClipboardList size={24} /></div>
            <div>
              <h3 style={{ margin: 0, color: '#7f8c8d', fontSize: '14px' }}>TOTAL RECORDS</h3>
              <p style={{ margin: '5px 0 0 0', fontSize: '24px', fontWeight: 'bold' }}>{stats.totalRecords}</p>
            </div>
          </div>

          <div style={{ background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', flex: 1, display: 'flex', alignItems: 'center', gap: '20px', borderLeft: '5px solid #2ecc71' }}>
            <div style={{ background: '#eafaf1', padding: '15px', borderRadius: '50%', color: '#2ecc71' }}><DollarSign size={24} /></div>
            <div>
              <h3 style={{ margin: 0, color: '#7f8c8d', fontSize: '14px' }}>TOTAL REVENUE</h3>
              <p style={{ margin: '5px 0 0 0', fontSize: '24px', fontWeight: 'bold' }}>${stats.totalRevenue.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;