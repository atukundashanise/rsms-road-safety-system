import React, { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { accidentsAPI } from '../../services/api';
import { formatDate } from '../../utils/helpers';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import SearchBar from '../../components/common/SearchBar';
import AccidentForm from './AccidentForm';

const COLUMNS = [
  { key:'accident_id', label:'ID' },
  { key:'date', label:'Date', render: v => formatDate(v) },
  { key:'location', label:'Location' },
  { key:'cause', label:'Cause' },
  { key:'severity', label:'Severity', render: v => <Badge status={v} label={v} /> },
  { key:'casualties', label:'Casualties' },
  { key:'status', label:'Status', render: v => <Badge status={v} label={v} /> },
  { key:'reported_by_name', label:'Reported By' },
];

export default function AccidentsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [filter, setFilter] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await accidentsAPI.list({ search, page, severity: filter });
      setItems(data.results || data); setTotal(data.count || 0);
    } catch { toast.error('Failed to load'); } finally { setLoading(false); }
  }, [search, page, filter]);

  useEffect(() => { load(); }, [load]);

  const handleVerify = async (id, e) => {
    e.stopPropagation();
    try { await accidentsAPI.verify(id); toast.success('Verified'); load(); }
    catch { toast.error('Failed'); }
  };

  return (
    <div>
      <PageHeader title="🚨 Accident Management" subtitle={`${total} total records`}
        actions={<Button onClick={() => { setSelected(null); setShowForm(true); }}>+ Report Accident</Button>} />
      <Card>
        <div style={{ display:'flex', gap:'12px', marginBottom:'16px', flexWrap:'wrap' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search accidents..." style={{ flex:1, minWidth:'200px' }} />
          <select value={filter} onChange={e => setFilter(e.target.value)} style={{ background:'var(--surface2)', border:'1px solid var(--border)', color:'var(--white)', padding:'9px 12px', borderRadius:'6px', fontSize:'13px' }}>
            <option value="">All Severities</option>
            <option value="minor">Minor</option>
            <option value="moderate">Moderate</option>
            <option value="serious">Serious</option>
            <option value="fatal">Fatal</option>
          </select>
        </div>
        {loading ? <p style={{ color:'var(--muted)', padding:'20px', textAlign:'center' }}>Loading...</p> : (
          <Table columns={[...COLUMNS, { key:'id', label:'Actions', render:(v,row) => (
            <div style={{ display:'flex', gap:'6px' }}>
              {row.status === 'pending' && <Button variant="success" size="sm" onClick={e => handleVerify(row.id,e)}>Verify</Button>}
            </div>
          )}]} data={items} onRowClick={row => { setSelected(row); setShowForm(true); }} />
        )}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:'16px', fontSize:'12px', color:'var(--muted)' }}>
          <span>Total: {total}</span>
          <div style={{ display:'flex', gap:'8px' }}>
            <Button variant="ghost" size="sm" onClick={() => setPage(p => Math.max(1,p-1))} disabled={page===1}>← Prev</Button>
            <span style={{ padding:'6px 12px' }}>Page {page}</span>
            <Button variant="ghost" size="sm" onClick={() => setPage(p => p+1)} disabled={items.length<20}>Next →</Button>
          </div>
        </div>
      </Card>
      <Modal open={showForm} onClose={() => { setShowForm(false); setSelected(null); }} title={selected ? `Accident: ${selected.accident_id}` : 'Report New Accident'} width={640}>
        <AccidentForm initial={selected} onSave={() => { setShowForm(false); setSelected(null); load(); }} onCancel={() => { setShowForm(false); setSelected(null); }} />
      </Modal>
    </div>
  );
}
