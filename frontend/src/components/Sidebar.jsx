import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, SquareParking, Car, ClipboardList, CreditCard, LogOut } from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  return (
    <div style={{ width: '250px', height: '100vh', background: '#2c3e50', color: '#fff', position: 'fixed', padding: '25px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'between' }}>
      <div>
        <h2 style={{ textAlign: 'center', margin: '0 0 30px 0', fontSize: '22px', letterSpacing: '1px' }}>🅿️ PSSMS Admin</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#fff', textDecoration: 'none', padding: '10px', borderRadius: '5px', background: '#34495e' }}><LayoutDashboard size={18} /> Dashboard</Link>
          <Link to="/slots" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#fff', textDecoration: 'none', padding: '10px' }}><SquareParking size={18} /> Parking Slots</Link>
          <Link to="/cars" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#fff', textDecoration: 'none', padding: '10px' }}><Car size={18} /> Car Registry</Link>
          <Link to="/records" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#fff', textDecoration: 'none', padding: '10px' }}><ClipboardList size={18} /> Parking Records</Link>
          <Link to="/payments" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#fff', textDecoration: 'none', padding: '10px' }}><CreditCard size={18} /> Payments</Link>
          <Link to="/report" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#fff', textDecoration: 'none', padding: '10px' }}><CreditCard size={18} /> Report</Link>
        </nav>
      </div>
      <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', background: '#e74c3c', color: '#fff', border: 'none', padding: '12px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
        <LogOut size={18} /> Sign Out
      </button>
    </div>
  );
};

export default Sidebar;