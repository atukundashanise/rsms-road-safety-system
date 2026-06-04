import React, { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { violationsAPI } from '../../services/api';
import { formatDate, formatCurrency } from '../../utils/helpers';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import SearchBar from '../../components/common/SearchBar';
import ViolationForm from './ViolationForm';

const COLS = [
  { key:'violation_id', label:'ID' },
  { key:'driver_name', label:'Driver' },
  { key:'plate_number', label:'Plate' },
  { key:'violation_type', label:'Type', render: v => <Badge status={v} label={v?.replace(/_/g,' ')} /> },
  { key:'location', label:'Location' },
  { key:'date', label:'Date', render: v => formatDate(v) },
  { key:'fine_amount', label:'Fine', render: v => formatCurrency(v) },
  { key:'status', label:'Status', render: v => <Badge status={v} label={v} /> },
];

export default function ViolationsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [filterType, setFilterType] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await violationsAPI.list({ search, page, violation_type: filterType });
      setItems(data.results || data); setTotal(data.count || 0);
    } catch { toast.error('Failed to load'); } finally { setLoading(false); }
  }, [search, page, filterType]);

  useEffect(() => { load(); }, [load]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this violation?')) return;
    try { await violationsAPI.delete(id); toast.success('Deleted'); load(); }
    catch { toast.error('Delete failed'); }
  };

  return (
    <div>
      <PageHeader title="⚖️ Violations" subtitle={`${total} total violations`}
        actions={<Button onClick={() => { setSelected(null); setShowForm(true); }}>+ Issue Violation</Button>} />
      <Card>
        <div style={{ display:'flex', gap:'12px', marginBottom:'16px', flexWrap:'wrap' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search by name, plate, ID..." style={{ flex:1, minWidth:'200px' }} />
          <select value={filterType} onChange={e => setFilterType(e.target.value)} style={{ background:'var(--surface2)', border:'1px solid var(--border)', color:'var(--white)', padding:'9px 12px', borderRadius:'6px', fontSize:'13px' }}>
            <option value="">All Types</option>
            {['speeding','reckless','drunk','overloading','parking','no_license','phone','seatbelt'].map(t => (
              <option key={t} value={t}>{t.replace(/_/g,' ')}</option>
            ))}
          </select>
        </div>
        {loading ? <p style={{ color:'var(--muted)', padding:'20px', textAlign:'center' }}>Loading...</p> : (
          <Table columns={[...COLS, { key:'id', label:'', render:(v,row) => (
            <Button variant="danger" size="sm" onClick={e => handleDelete(row.id,e)}>Delete</Button>
          )}]} data={items} onRowClick={row => { setSelected(row); setShowForm(true); }} />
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
      <Modal open={showForm} onClose={() => { setShowForm(false); setSelected(null); }} title={selected ? `Violation: ${selected.violation_id}` : 'Issue New Violation'} width={620}>
        <ViolationForm initial={selected} onSave={() => { setShowForm(false); setSelected(null); load(); }} onCancel={() => { setShowForm(false); setSelected(null); }} />
      </Modal>
    </div>
  );
}
