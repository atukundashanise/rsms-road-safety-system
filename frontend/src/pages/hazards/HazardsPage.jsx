import React, { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { hazardsAPI } from '../../services/api';
import { formatDate } from '../../utils/helpers';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import SearchBar from '../../components/common/SearchBar';
import HazardForm from './HazardForm';

const TYPE_EMOJI = { pothole:'🕳️', fallen_tree:'🌳', damaged_bridge:'🌉', flood:'🌊', missing_sign:'🚧', construction:'👷', other:'⚠️' };

const COLS = [
  { key:'hazard_id', label:'ID' },
  { key:'hazard_type', label:'Type', render: v => <span>{TYPE_EMOJI[v]||'⚠️'} {v?.replace(/_/g,' ')}</span> },
  { key:'location', label:'Location' },
  { key:'priority', label:'Priority', render: v => <Badge status={v} label={v} /> },
  { key:'status', label:'Status', render: v => <Badge status={v} label={v} /> },
  { key:'confirmed', label:'✓ Confirmed' },
  { key:'not_there', label:'✗ Dismissed' },
  { key:'created_at', label:'Reported', render: v => formatDate(v) },
];

export default function HazardsPage() {
  const [items, setItems] = useState([]); const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(''); const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null); const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0); const [filterStatus, setFilterStatus] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await hazardsAPI.list({ search, page, status: filterStatus });
      setItems(data.results || data); setTotal(data.count || 0);
    } catch { toast.error('Failed to load'); } finally { setLoading(false); }
  }, [search, page, filterStatus]);

  useEffect(() => { load(); }, [load]);

  const handleAction = async (id, action, e) => {
    e.stopPropagation();
    try {
      await hazardsAPI[action](id); toast.success('Updated'); load();
    } catch { toast.error('Action failed'); }
  };

  return (
    <div>
      <PageHeader title="⚠️ Road Hazards" subtitle={`${total} reported hazards`}
        actions={<Button onClick={() => { setSelected(null); setShowForm(true); }}>+ Report Hazard</Button>} />
      <Card>
        <div style={{ display:'flex', gap:'12px', marginBottom:'16px', flexWrap:'wrap' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search hazards..." style={{ flex:1 }} />
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ background:'var(--surface2)', border:'1px solid var(--border)', color:'var(--white)', padding:'9px 12px', borderRadius:'6px', fontSize:'13px' }}>
            <option value="">All Status</option>
            <option value="open">Open</option><option value="assigned">Assigned</option>
            <option value="in_progress">In Progress</option><option value="resolved">Resolved</option>
          </select>
        </div>
        {loading ? <p style={{ color:'var(--muted)', padding:'20px', textAlign:'center' }}>Loading...</p> : (
          <Table columns={[...COLS, { key:'id', label:'Actions', render:(v,row) => (
            <div style={{ display:'flex', gap:'6px' }}>
              <Button variant="success" size="sm" onClick={e => handleAction(row.id,'confirm',e)}>✓</Button>
              <Button variant="ghost" size="sm" onClick={e => handleAction(row.id,'dismiss',e)}>✗</Button>
            </div>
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
      <Modal open={showForm} onClose={() => { setShowForm(false); setSelected(null); }} title={selected ? `Hazard: ${selected.hazard_id}` : 'Report New Hazard'} width={580}>
        <HazardForm initial={selected} onSave={() => { setShowForm(false); setSelected(null); load(); }} onCancel={() => { setShowForm(false); setSelected(null); }} />
      </Modal>
    </div>
  );
}
