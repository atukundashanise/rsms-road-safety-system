import React from 'react';
export default function Button({ children, variant='primary', size='md', onClick, disabled, style={}, type='button' }) {
  const variants = {
    primary: { background:'var(--yellow)', color:'#0a0c0f', border:'none' },
    danger:  { background:'var(--red)', color:'#fff', border:'none' },
    ghost:   { background:'transparent', color:'var(--muted)', border:'1px solid var(--border)' },
    success: { background:'var(--green)', color:'#fff', border:'none' },
  };
  const sizes = { sm:{ padding:'6px 14px', fontSize:'12px' }, md:{ padding:'9px 20px', fontSize:'13px' }, lg:{ padding:'12px 28px', fontSize:'15px' } };
  return (
    <button type={type} onClick={onClick} disabled={disabled} style={{
      ...variants[variant], ...sizes[size], borderRadius:'var(--radius-sm)',
      fontWeight:'600', cursor: disabled?'not-allowed':'pointer', opacity: disabled?0.5:1,
      transition:'all 0.15s', fontFamily:'inherit', ...style
    }}>{children}</button>
  );
}
