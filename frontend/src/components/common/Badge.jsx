import React from 'react';
const colors = {
  pending:'#f5c400', open:'#3b82f6', investigating:'#a855f7', closed:'#64748b',
  issued:'#f97316', paid:'#22c55e', appealed:'#3b82f6', cancelled:'#64748b',
  active:'#22c55e', suspended:'#e63946', expired:'#f97316', revoked:'#e63946',
  minor:'#22c55e', moderate:'#f5c400', serious:'#f97316', fatal:'#e63946',
  completed:'#22c55e', in_progress:'#3b82f6', assigned:'#f5c400',
  high:'#e63946', critical:'#e63946', medium:'#f97316', low:'#22c55e',
};
export default function Badge({ label, status }) {
  const color = colors[status || label?.toLowerCase()] || '#64748b';
  return (
    <span style={{ display:'inline-block', padding:'3px 10px', borderRadius:'12px', fontSize:'11px', fontWeight:'600', background:`${color}22`, color, border:`1px solid ${color}44`, textTransform:'capitalize' }}>
      {label || status}
    </span>
  );
}
