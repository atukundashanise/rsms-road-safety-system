import React from 'react';
export default function SearchBar({ value, onChange, placeholder='Search...', style={} }) {
  return (
    <div style={{ position:'relative', ...style }}>
      <span style={{ position:'absolute', left:'12px', top:'50%', transform:'translateY(-50%)', color:'var(--muted)', fontSize:'14px' }}>🔍</span>
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width:'100%', background:'var(--surface2)', border:'1px solid var(--border)', color:'var(--white)', padding:'9px 12px 9px 36px', borderRadius:'var(--radius-sm)', fontSize:'13px', outline:'none' }} />
    </div>
  );
}
