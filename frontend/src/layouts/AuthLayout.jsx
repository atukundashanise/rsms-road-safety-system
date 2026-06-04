import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', display:'flex', alignItems:'center', justifyContent:'center', padding:'24px' }}>
      <div style={{ width:'100%', maxWidth:'440px' }}>
        <div style={{ textAlign:'center', marginBottom:'32px' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:'10px', marginBottom:'8px' }}>
            <div style={{ width:'40px', height:'40px', background:'var(--yellow)', borderRadius:'10px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px' }}>🛡️</div>
            <span style={{ fontSize:'22px', fontWeight:'800', letterSpacing:'-0.5px' }}>RoadSafe<span style={{ color:'var(--yellow)' }}> Uganda</span></span>
          </div>
          <p style={{ color:'var(--muted)', fontSize:'13px' }}>Road Safety Management System</p>
        </div>
        <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:'32px', boxShadow:'var(--shadow)' }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
