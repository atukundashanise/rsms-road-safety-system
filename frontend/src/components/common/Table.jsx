import React, { useState } from 'react';
export default function Table({ columns, data, onRowClick }) {
  return (
    <div style={{ overflowX:'auto' }}>
      <table style={{ width:'100%', borderCollapse:'collapse', fontSize:'13px' }}>
        <thead>
          <tr style={{ borderBottom:'1px solid var(--border)' }}>
            {columns.map(col => (
              <th key={col.key} style={{ padding:'10px 14px', textAlign:'left', color:'var(--muted)', fontWeight:'600', fontSize:'11px', textTransform:'uppercase', letterSpacing:'0.5px', whiteSpace:'nowrap' }}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data?.length ? data.map((row, i) => (
            <tr key={row.id || i} onClick={() => onRowClick?.(row)} style={{ borderBottom:'1px solid var(--border)', cursor: onRowClick ? 'pointer' : 'default', transition:'background 0.1s' }}
              onMouseEnter={e => e.currentTarget.style.background='var(--surface2)'}
              onMouseLeave={e => e.currentTarget.style.background='transparent'}>
              {columns.map(col => (
                <td key={col.key} style={{ padding:'12px 14px', color:'var(--white)', verticalAlign:'middle' }}>
                  {col.render ? col.render(row[col.key], row) : (row[col.key] ?? '—')}
                </td>
              ))}
            </tr>
          )) : (
            <tr><td colSpan={columns.length} style={{ padding:'40px', textAlign:'center', color:'var(--muted)' }}>No records found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
