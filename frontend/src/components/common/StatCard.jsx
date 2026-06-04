import React from 'react';
export default function StatCard({ label, value, icon, color='var(--yellow)', change }) {
  return (
    <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:'20px', display:'flex', alignItems:'flex-start', gap:'14px' }}>
      <div style={{ width:'48px', height:'48px', borderRadius:'12px', background:`${color}18`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'22px', flexShrink:0 }}>{icon}</div>
      <div style={{ flex:1 }}>
        <div style={{ fontSize:'12px', color:'var(--muted)', marginBottom:'4px', textTransform:'uppercase', letterSpacing:'0.5px' }}>{label}</div>
        <div style={{ fontSize:'28px', fontWeight:'800', color:'var(--white)', lineHeight:1 }}>{value ?? '—'}</div>
        {change !== undefined && (
          <div style={{ fontSize:'11px', color: change >= 0 ? 'var(--green)' : 'var(--red)', marginTop:'4px' }}>
            {change >= 0 ? '↑' : '↓'} {Math.abs(change)}% this month
          </div>
        )}
      </div>
    </div>
  );
}
