import React from 'react';
export default function Card({ title, children, action, style={} }) {
  return (
    <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:'20px', ...style }}>
      {title && (
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'16px' }}>
          <h3 style={{ fontSize:'15px', fontWeight:'700', color:'var(--white)' }}>{title}</h3>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}
