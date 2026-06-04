import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { hazardsAPI } from '../../services/api';
import Button from '../../components/common/Button';
import FormField, { Input, Select, Textarea } from '../../components/forms/FormField';

export default function HazardForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({
    hazard_type: initial?.hazard_type||'pothole', location: initial?.location||'',
    latitude: initial?.latitude||'', longitude: initial?.longitude||'',
    description: initial?.description||'', priority: initial?.priority||'medium',
    status: initial?.status||'open',
  });
  const [loading, setLoading] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true);
    try {
      if (initial?.id) { await hazardsAPI.update(initial.id, form); toast.success('Updated'); }
      else { await hazardsAPI.create(form); toast.success('Hazard reported'); }
      onSave();
    } catch { toast.error('Save failed'); } finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
        <FormField label="Hazard Type" required>
          <Select value={form.hazard_type} onChange={set('hazard_type')}>
            {['pothole','fallen_tree','damaged_bridge','flood','missing_sign','construction','other'].map(t => (
              <option key={t} value={t}>{t.replace(/_/g,' ')}</option>
            ))}
          </Select>
        </FormField>
        <FormField label="Priority">
          <Select value={form.priority} onChange={set('priority')}>
            <option value="low">Low</option><option value="medium">Medium</option>
            <option value="high">High</option><option value="critical">Critical</option>
          </Select>
        </FormField>
        <FormField label="Status">
          <Select value={form.status} onChange={set('status')}>
            <option value="open">Open</option><option value="assigned">Assigned</option>
            <option value="in_progress">In Progress</option><option value="resolved">Resolved</option>
          </Select>
        </FormField>
        <FormField label="Latitude"><Input value={form.latitude} onChange={set('latitude')} placeholder="0.347600" /></FormField>
        <FormField label="Longitude"><Input value={form.longitude} onChange={set('longitude')} placeholder="32.582500" /></FormField>
      </div>
      <FormField label="Location" required><Input value={form.location} onChange={set('location')} required /></FormField>
      <FormField label="Description" required><Textarea value={form.description} onChange={set('description')} required /></FormField>
      <div style={{ display:'flex', gap:'10px', justifyContent:'flex-end', marginTop:'8px' }}>
        <Button variant="ghost" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={loading}>{loading ? 'Saving...' : (initial ? 'Update' : 'Report Hazard')}</Button>
      </div>
    </form>
  );
}
