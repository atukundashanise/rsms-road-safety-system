import React from 'react';
export default function FormField({ label, error, children, required }) {
  return (
    <div style={{ marginBottom:'16px' }}>
      {label && <label style={{ display:'block', fontSize:'12px', fontWeight:'600', color:'var(--muted)', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.5px' }}>{label}{required && <span style={{ color:'var(--red)' }}> *</span>}</label>}
      {children}
      {error && <p style={{ color:'var(--red)', fontSize:'11px', marginTop:'4px' }}>{error}</p>}
    </div>
  );
}

export function Input({ ...props }) {
  return <input {...props} style={{ width:'100%', background:'var(--surface2)', border:'1px solid var(--border)', color:'var(--white)', padding:'10px 12px', borderRadius:'var(--radius-sm)', fontSize:'13px', outline:'none', ...props.style }} />;
}

export function Select({ children, ...props }) {
  return <select {...props} style={{ width:'100%', background:'var(--surface2)', border:'1px solid var(--border)', color:'var(--white)', padding:'10px 12px', borderRadius:'var(--radius-sm)', fontSize:'13px', outline:'none', ...props.style }}>{children}</select>;
}

export function Textarea({ ...props }) {
  return <textarea {...props} style={{ width:'100%', background:'var(--surface2)', border:'1px solid var(--border)', color:'var(--white)', padding:'10px 12px', borderRadius:'var(--radius-sm)', fontSize:'13px', outline:'none', resize:'vertical', minHeight:'80px', ...props.style }} />;
}
