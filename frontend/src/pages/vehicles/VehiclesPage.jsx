import React, { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { vehiclesAPI } from '../../services/api';
import { formatDate } from '../../utils/helpers';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import SearchBar from '../../components/common/SearchBar';
import VehicleForm from './VehicleForm';

const COLS = [
  { key:'registration_number', label:'Reg. No.' },
  { key:'make', label:'Make' },
  { key:'model', label:'Model' },
  { key:'year', label:'Year' },
  { key:'vehicle_type', label:'Type', render: v => <Badge status="active" label={v} /> },
  { key:'owner_name', label:'Owner' },
  { key:'owner_contact', label:'Contact' },
  { key:'insurance_expiry', label:'Insurance Expiry', render: v => {
    const expired = v && new Date(v) < new Date();
    return <span style={{ color: expired ? 'var(--red)' : 'inherit' }}>{formatDate(v)}{expired ? ' ⚠' : ''}</span>;
  }},
  { key:'status', label:'Status', render: v => <Badge status={v} label={v} /> },
];

export default function VehiclesPage() {
  const [items, setItems] = useState([]); const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(''); const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null); const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0); const [filterType, setFilterType] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await vehiclesAPI.list({ search, page, vehicle_type: filterType });
      setItems(data.results || data); setTotal(data.count || 0);
    } catch { toast.error('Failed to load'); } finally { setLoading(false); }
  }, [search, page, filterType]);

  useEffect(() => { load(); }, [load]);

  return (
    <div>
      <PageHeader title="🚗 Vehicle Management" subtitle={`${total} registered vehicles`}
        actions={<Button onClick={() => { setSelected(null); setShowForm(true); }}>+ Register Vehicle</Button>} />
      <Card>
        <div style={{ display:'flex', gap:'12px', marginBottom:'16px', flexWrap:'wrap' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search by reg. number, owner, chassis..." style={{ flex:1 }} />
          <select value={filterType} onChange={e => setFilterType(e.target.value)} style={{ background:'var(--surface2)', border:'1px solid var(--border)', color:'var(--white)', padding:'9px 12px', borderRadius:'6px', fontSize:'13px' }}>
            <option value="">All Types</option>
            {['car','bus','truck','motorcycle','taxi','minibus'].map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        {loading ? <p style={{ color:'var(--muted)', padding:'20px', textAlign:'center' }}>Loading...</p> : (
          <Table columns={COLS} data={items} onRowClick={row => { setSelected(row); setShowForm(true); }} />
        )}
        <div style={{ display:'flex', justifyContent:'space-between', marginTop:'16px', fontSize:'12px', color:'var(--muted)' }}>
          <span>Total: {total}</span>
          <div style={{ display:'flex', gap:'8px' }}>
            <Button variant="ghost" size="sm" onClick={() => setPage(p => Math.max(1,p-1))} disabled={page===1}>← Prev</Button>
            <span style={{ padding:'6px 12px' }}>Page {page}</span>
            <Button variant="ghost" size="sm" onClick={() => setPage(p => p+1)} disabled={items.length<20}>Next →</Button>
          </div>
        </div>
      </Card>
      <Modal open={showForm} onClose={() => { setShowForm(false); setSelected(null); }} title={selected ? `Vehicle: ${selected.registration_number}` : 'Register New Vehicle'} width={660}>
        <VehicleForm initial={selected} onSave={() => { setShowForm(false); setSelected(null); load(); }} onCancel={() => { setShowForm(false); setSelected(null); }} />
      </Modal>
    </div>
  );
}
