import React, { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { emergencyAPI } from '../../services/api';
import { formatDate } from '../../utils/helpers';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import SearchBar from '../../components/common/SearchBar';
import EmergencyForm from './EmergencyForm';

export default function EmergencyPage() {
  const [items, setItems] = useState([]); const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(''); const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try { const { data } = await emergencyAPI.list({ search }); setItems(data.results || data); }
    catch { toast.error('Failed to load'); } finally { setLoading(false); }
  }, [search]);

  useEffect(() => { load(); }, [load]);

  const handleAction = async (id, action) => {
    try { await emergencyAPI[action](id); toast.success('Status updated'); load(); }
    catch { toast.error('Action failed'); }
  };

  const STATUS_ICON = { pending:'🔴', assigned:'🟡', in_progress:'🔵', completed:'🟢', cancelled:'⚫' };
  const TYPE_ICON = { ambulance:'🚑', fire:'🚒', police:'🚔', rescue:'🚁' };

  return (
    <div>
      <PageHeader title="🚑 Emergency Response" subtitle="Manage emergency dispatches and responses"
        actions={<Button onClick={() => { setSelected(null); setShowForm(true); }}>+ New Emergency</Button>} />
      <div style={{ display:'flex', gap:'12px', marginBottom:'20px' }}>
        <SearchBar value={search} onChange={setSearch} placeholder="Search emergencies..." style={{ flex:1 }} />
      </div>
      {loading ? <p style={{ color:'var(--muted)', padding:'40px', textAlign:'center' }}>Loading...</p> : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(340px,1fr))', gap:'14px' }}>
          {items.map(item => (
            <Card key={item.id} style={{ borderLeft:`3px solid ${item.status==='pending'?'var(--red)':item.status==='in_progress'?'var(--blue)':'var(--green)'}` }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'12px' }}>
                <div>
                  <div style={{ fontWeight:'700', fontSize:'15px', display:'flex', alignItems:'center', gap:'6px' }}>
                    {TYPE_ICON[item.response_type]||'🚨'} {item.response_id}
                  </div>
                  <div style={{ fontSize:'11px', color:'var(--muted)', marginTop:'2px' }}>{item.response_type?.toUpperCase()}</div>
                </div>
                <Badge status={item.status} label={item.status?.replace(/_/g,' ')} />
              </div>
              <div style={{ fontSize:'13px', marginBottom:'8px' }}>📍 {item.location}</div>
              <div style={{ fontSize:'12px', color:'var(--muted)', marginBottom:'12px' }}>{item.description}</div>
              <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
                {item.status === 'pending' && <Button variant="primary" size="sm" onClick={() => handleAction(item.id,'dispatch')}>Dispatch</Button>}
                {item.status === 'assigned' && <Button variant="success" size="sm" onClick={() => handleAction(item.id,'arrive')}>Mark Arrived</Button>}
                {item.status === 'in_progress' && <Button variant="success" size="sm" onClick={() => handleAction(item.id,'complete')}>Complete</Button>}
                <Button variant="ghost" size="sm" onClick={() => { setSelected(item); setShowForm(true); }}>Details</Button>
              </div>
            </Card>
          ))}
          {!items.length && <p style={{ color:'var(--muted)', padding:'40px', textAlign:'center', gridColumn:'1/-1' }}>No emergency records found</p>}
        </div>
      )}
      <Modal open={showForm} onClose={() => { setShowForm(false); setSelected(null); }} title={selected ? `Emergency: ${selected.response_id}` : 'New Emergency Response'} width={560}>
        <EmergencyForm initial={selected} onSave={() => { setShowForm(false); setSelected(null); load(); }} onCancel={() => { setShowForm(false); setSelected(null); }} />
      </Modal>
    </div>
  );
}
