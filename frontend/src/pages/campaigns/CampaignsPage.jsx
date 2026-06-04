import React, { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { campaignsAPI } from '../../services/api';
import { formatDate } from '../../utils/helpers';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import SearchBar from '../../components/common/SearchBar';
import FormField, { Input, Select, Textarea } from '../../components/forms/FormField';

export default function CampaignsPage() {
  const [items, setItems] = useState([]); const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(''); const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try { const { data } = await campaignsAPI.list({ search }); setItems(data.results||data); }
    catch { toast.error('Failed to load'); } finally { setLoading(false); }
  }, [search]);

  useEffect(() => { load(); }, [load]);

  return (
    <div>
      <PageHeader title="📢 Safety Campaigns" subtitle="Manage road safety awareness campaigns"
        actions={<Button onClick={() => { setSelected(null); setShowForm(true); }}>+ New Campaign</Button>} />
      <div style={{ display:'flex', gap:'12px', marginBottom:'20px' }}>
        <SearchBar value={search} onChange={setSearch} placeholder="Search campaigns..." style={{ flex:1 }} />
      </div>
      {loading ? <p style={{ color:'var(--muted)', padding:'40px', textAlign:'center' }}>Loading...</p> : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))', gap:'16px' }}>
          {items.map(c => (
            <Card key={c.id} style={{ cursor:'pointer' }} onClick={() => { setSelected(c); setShowForm(true); }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'12px' }}>
                <h3 style={{ fontSize:'15px', fontWeight:'700', flex:1 }}>{c.title}</h3>
                <Badge status={c.status} label={c.status} />
              </div>
              <p style={{ fontSize:'12px', color:'var(--muted)', marginBottom:'12px', lineHeight:1.6 }}>{c.description?.slice(0,120)}...</p>
              <div style={{ fontSize:'11px', color:'var(--muted)', display:'flex', justifyContent:'space-between' }}>
                <span>📅 {formatDate(c.start_date)} — {formatDate(c.end_date)}</span>
                <span>👁 {c.views_count} views</span>
              </div>
            </Card>
          ))}
          {!items.length && <p style={{ color:'var(--muted)', gridColumn:'1/-1', textAlign:'center', padding:'40px' }}>No campaigns found</p>}
        </div>
      )}
      <Modal open={showForm} onClose={() => { setShowForm(false); setSelected(null); }} title={selected ? 'Edit Campaign' : 'New Campaign'} width={560}>
        <CampaignForm initial={selected} onSave={() => { setShowForm(false); setSelected(null); load(); }} onCancel={() => { setShowForm(false); setSelected(null); }} />
      </Modal>
    </div>
  );
}

function CampaignForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: initial?.title||'', description: initial?.description||'',
    start_date: initial?.start_date||'', end_date: initial?.end_date||'',
    status: initial?.status||'draft', target_audience: initial?.target_audience||'',
  });
  const [loading, setLoading] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true);
    try {
      if (initial?.id) { await campaignsAPI.update(initial.id, form); toast.success('Updated'); }
      else { await campaignsAPI.create(form); toast.success('Campaign created'); }
      onSave();
    } catch { toast.error('Save failed'); } finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormField label="Title" required><Input value={form.title} onChange={set('title')} required /></FormField>
      <FormField label="Description" required><Textarea value={form.description} onChange={set('description')} required /></FormField>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
        <FormField label="Start Date" required><Input type="date" value={form.start_date} onChange={set('start_date')} required /></FormField>
        <FormField label="End Date" required><Input type="date" value={form.end_date} onChange={set('end_date')} required /></FormField>
        <FormField label="Status">
          <Select value={form.status} onChange={set('status')}>
            <option value="draft">Draft</option><option value="active">Active</option>
            <option value="completed">Completed</option><option value="cancelled">Cancelled</option>
          </Select>
        </FormField>
        <FormField label="Target Audience"><Input value={form.target_audience} onChange={set('target_audience')} placeholder="e.g. Bus Drivers, Youth" /></FormField>
      </div>
      <div style={{ display:'flex', gap:'10px', justifyContent:'flex-end', marginTop:'8px' }}>
        <Button variant="ghost" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={loading}>{loading ? 'Saving...' : (initial ? 'Update' : 'Create Campaign')}</Button>
      </div>
    </form>
  );
}
