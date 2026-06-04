import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../redux/slices/authSlice';
import { toggleSidebar } from '../redux/slices/uiSlice';

const NAV = [
  { to:'/dashboard', icon:'📊', label:'Dashboard' },
  { to:'/accidents', icon:'🚨', label:'Accidents' },
  { to:'/violations', icon:'⚖️', label:'Violations' },
  { to:'/drivers', icon:'🪪', label:'Drivers' },
  { to:'/vehicles', icon:'🚗', label:'Vehicles' },
  { to:'/hazards', icon:'⚠️', label:'Hazards' },
  { to:'/emergency', icon:'🚑', label:'Emergency' },
  { to:'/payments', icon:'💳', label:'Payments' },
  { to:'/campaigns', icon:'📢', label:'Campaigns' },
  { to:'/reports', icon:'📈', label:'Reports' },
];

export default function MainLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(s => s.auth);
  const { sidebarOpen } = useSelector(s => s.ui);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate('/login');
  };

  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden' }}>
      {/* Sidebar */}
      <aside style={{
        width: sidebarOpen ? 'var(--sidebar-w)' : '64px',
        background:'var(--surface)', borderRight:'1px solid var(--border)',
        display:'flex', flexDirection:'column', flexShrink:0,
        transition:'width 0.2s ease', overflow:'hidden',
      }}>
        {/* Logo */}
        <div style={{ padding:'0 16px', height:'var(--nav-h)', display:'flex', alignItems:'center', gap:'10px', borderBottom:'1px solid var(--border)', flexShrink:0 }}>
          <div style={{ width:'36px', height:'36px', background:'var(--yellow)', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'18px', flexShrink:0 }}>🛡️</div>
          {sidebarOpen && <span style={{ fontWeight:'800', fontSize:'15px', whiteSpace:'nowrap', letterSpacing:'-0.3px' }}>RoadSafe<span style={{ color:'var(--yellow)' }}> UG</span></span>}
        </div>
        {/* Nav */}
        <nav style={{ flex:1, overflowY:'auto', padding:'10px 8px' }}>
          {NAV.map(({ to, icon, label }) => (
            <NavLink key={to} to={to} style={({ isActive }) => ({
              display:'flex', alignItems:'center', gap:'10px',
              padding:'10px', borderRadius:'var(--radius-sm)', marginBottom:'2px',
              background: isActive ? 'rgba(240,180,41,0.12)' : 'transparent',
              color: isActive ? 'var(--yellow)' : 'var(--muted)',
              fontWeight: isActive ? '600' : '400',
              fontSize:'14px', whiteSpace:'nowrap',
              transition:'all 0.15s',
              textDecoration:'none',
            })}>
              <span style={{ fontSize:'18px', flexShrink:0, width:'24px', textAlign:'center' }}>{icon}</span>
              {sidebarOpen && label}
            </NavLink>
          ))}
        </nav>
        {/* User */}
        <div style={{ padding:'12px 8px', borderTop:'1px solid var(--border)', flexShrink:0 }}>
          <NavLink to="/profile" style={{ display:'flex', alignItems:'center', gap:'10px', padding:'10px', borderRadius:'var(--radius-sm)', color:'var(--muted)', fontSize:'13px', textDecoration:'none' }}>
            <div style={{ width:'30px', height:'30px', borderRadius:'50%', background:'var(--yellow)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'14px', flexShrink:0 }}>👤</div>
            {sidebarOpen && <div style={{ overflow:'hidden' }}><div style={{ fontWeight:'600', color:'var(--white)', fontSize:'12px', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{user?.first_name} {user?.last_name}</div><div style={{ fontSize:'10px', textTransform:'uppercase', letterSpacing:'0.5px' }}>{user?.role}</div></div>}
          </NavLink>
          <button onClick={handleLogout} style={{ width:'100%', display:'flex', alignItems:'center', gap:'10px', padding:'8px 10px', borderRadius:'var(--radius-sm)', background:'transparent', border:'none', color:'var(--muted)', fontSize:'13px', marginTop:'4px' }}>
            <span style={{ fontSize:'16px', flexShrink:0, width:'24px', textAlign:'center' }}>🚪</span>
            {sidebarOpen && 'Logout'}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
        {/* Topbar */}
        <header style={{ height:'var(--nav-h)', background:'var(--surface)', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', padding:'0 24px', gap:'16px', flexShrink:0 }}>
          <button onClick={() => dispatch(toggleSidebar())} style={{ background:'transparent', border:'none', color:'var(--muted)', fontSize:'20px', padding:'4px 8px', borderRadius:'6px' }}>☰</button>
          <div style={{ flex:1 }} />
          <div style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'12px', color:'var(--muted)' }}>
            <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:'var(--green)', animation:'pulse 2s infinite' }} />
            System Online
          </div>
        </header>
        {/* Content */}
        <main style={{ flex:1, overflowY:'auto', padding:'28px' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
