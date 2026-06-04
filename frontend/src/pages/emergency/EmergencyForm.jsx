import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { emergencyAPI } from '../../services/api';
import Button from '../../components/common/Button';
import FormField, { Input, Select, Textarea } from '../../components/forms/FormField';

export default function EmergencyForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({
    response_type: initial?.response_type||'ambulance', location: initial?.location||'',
    latitude: initial?.latitude||'', longitude: initial?.longitude||'',
    description: initial?.description||'', status: initial?.status||'pending', notes: initial?.notes||'',
  });
  const [loading, setLoading] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true);
    try {
      if (initial?.id) { await emergencyAPI.update?.(initial.id, form) || null; toast.success('Updated'); }
      else { await emergencyAPI.create(form); toast.success('Emergency created'); }
      onSave();
    } catch { toast.error('Save failed'); } finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
        <FormField label="Response Type" required>
          <Select value={form.response_type} onChange={set('response_type')}>
            <option value="ambulance">🚑 Ambulance</option><option value="fire">🚒 Fire Brigade</option>
            <option value="police">🚔 Police</option><option value="rescue">🚁 Rescue Team</option>
          </Select>
        </FormField>
        <FormField label="Status">
          <Select value={form.status} onChange={set('status')}>
            <option value="pending">Pending</option><option value="assigned">Assigned</option>
            <option value="in_progress">In Progress</option><option value="completed">Completed</option>
          </Select>
        </FormField>
        <FormField label="Latitude"><Input value={form.latitude} onChange={set('latitude')} /></FormField>
        <FormField label="Longitude"><Input value={form.longitude} onChange={set('longitude')} /></FormField>
      </div>
      <FormField label="Location" required><Input value={form.location} onChange={set('location')} required /></FormField>
      <FormField label="Description" required><Textarea value={form.description} onChange={set('description')} required /></FormField>
      <FormField label="Notes"><Textarea value={form.notes} onChange={set('notes')} /></FormField>
      <div style={{ display:'flex', gap:'10px', justifyContent:'flex-end', marginTop:'8px' }}>
        <Button variant="ghost" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={loading}>{loading ? 'Saving...' : (initial ? 'Update' : 'Create Emergency')}</Button>
      </div>
    </form>
  );
}
