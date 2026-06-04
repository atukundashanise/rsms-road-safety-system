import React, { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { driversAPI } from '../../services/api';
import { formatDate } from '../../utils/helpers';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import SearchBar from '../../components/common/SearchBar';
import DriverForm from './DriverForm';

const COLS = [
  { key:'driver_id', label:'ID' },
  { key:'full_name', label:'Full Name' },
  { key:'license_number', label:'License No.' },
  { key:'license_category', label:'Category', render: v => <Badge status="active" label={`Class ${v}`} /> },
  { key:'phone', label:'Phone' },
  { key:'district', label:'District' },
  { key:'license_expiry_date', label:'Expiry', render: v => {
    const expired = new Date(v) < new Date();
    return <span style={{ color: expired ? 'var(--red)' : 'inherit' }}>{formatDate(v)}{expired ? ' ⚠' : ''}</span>;
  }},
  { key:'status', label:'Status', render: v => <Badge status={v} label={v} /> },
];

export default function DriversPage() {
  const [items, setItems] = useState([]); const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(''); const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null); const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0); const [expiring, setExpiring] = useState([]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [main, exp] = await Promise.all([
        driversAPI.list({ search, page }),
        driversAPI.expiringSoon(),
      ]);
      setItems(main.data.results || main.data); setTotal(main.data.count || 0);
      setExpiring(exp.data || []);
    } catch { toast.error('Failed to load'); } finally { setLoading(false); }
  }, [search, page]);

  useEffect(() => { load(); }, [load]);

  return (
    <div>
      <PageHeader title="🪪 Driver Management" subtitle={`${total} registered drivers`}
        actions={<Button onClick={() => { setSelected(null); setShowForm(true); }}>+ Register Driver</Button>} />
      {expiring.length > 0 && (
        <div style={{ background:'rgba(249,115,22,0.1)', border:'1px solid rgba(249,115,22,0.3)', borderRadius:'8px', padding:'12px 16px', marginBottom:'16px', fontSize:'13px', color:'var(--orange)' }}>
          ⚠️ {expiring.length} driver license(s) expiring within 30 days
        </div>
      )}
      <Card>
        <div style={{ display:'flex', gap:'12px', marginBottom:'16px' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search by name, license, ID..." style={{ flex:1 }} />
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
      <Modal open={showForm} onClose={() => { setShowForm(false); setSelected(null); }} title={selected ? `Driver: ${selected.driver_id}` : 'Register New Driver'} width={660}>
        <DriverForm initial={selected} onSave={() => { setShowForm(false); setSelected(null); load(); }} onCancel={() => { setShowForm(false); setSelected(null); }} />
      </Modal>
    </div>
  );
}
