import React from 'react';
export default function PageHeader({ title, subtitle, actions }) {
  return (
    <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:'24px', flexWrap:'wrap', gap:'12px' }}>
      <div>
        <h1 style={{ fontSize:'24px', fontWeight:'800', color:'var(--white)', letterSpacing:'-0.5px' }}>{title}</h1>
        {subtitle && <p style={{ color:'var(--muted)', fontSize:'13px', marginTop:'4px' }}>{subtitle}</p>}
      </div>
      {actions && <div style={{ display:'flex', gap:'10px', alignItems:'center' }}>{actions}</div>}
    </div>
  );
}
