import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { accidentsAPI } from '../../services/api';
import Button from '../../components/common/Button';
import FormField, { Input, Select, Textarea } from '../../components/forms/FormField';

export default function AccidentForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({
    date: initial?.date || '', time: initial?.time || '', location: initial?.location || '',
    latitude: initial?.latitude || '', longitude: initial?.longitude || '',
    cause: initial?.cause || '', severity: initial?.severity || 'minor',
    casualties: initial?.casualties || 0, injuries: initial?.injuries || 0,
    vehicles_involved: initial?.vehicles_involved || 1,
    description: initial?.description || '', witness_name: initial?.witness_name || '',
    witness_contact: initial?.witness_contact || '', police_report_number: initial?.police_report_number || '',
    status: initial?.status || 'pending',
  });
  const [loading, setLoading] = useState(false);
  const set = k => e => setForm({...form, [k]: e.target.value});

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true);
    try {
      if (initial?.id) { await accidentsAPI.update(initial.id, form); toast.success('Updated'); }
      else { await accidentsAPI.create(form); toast.success('Accident reported'); }
      onSave();
    } catch (err) { toast.error(err.response?.data?.detail || 'Failed to save'); }
    finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
        <FormField label="Date" required><Input type="date" value={form.date} onChange={set('date')} required /></FormField>
        <FormField label="Time" required><Input type="time" value={form.time} onChange={set('time')} required /></FormField>
        <FormField label="Severity" required>
          <Select value={form.severity} onChange={set('severity')}>
            <option value="minor">Minor</option><option value="moderate">Moderate</option>
            <option value="serious">Serious</option><option value="fatal">Fatal</option>
          </Select>
        </FormField>
        <FormField label="Status">
          <Select value={form.status} onChange={set('status')}>
            <option value="pending">Pending</option><option value="open">Open</option>
            <option value="investigating">Investigating</option><option value="closed">Closed</option>
          </Select>
        </FormField>
        <FormField label="Casualties"><Input type="number" value={form.casualties} onChange={set('casualties')} min="0" /></FormField>
        <FormField label="Injuries"><Input type="number" value={form.injuries} onChange={set('injuries')} min="0" /></FormField>
        <FormField label="Vehicles Involved"><Input type="number" value={form.vehicles_involved} onChange={set('vehicles_involved')} min="1" /></FormField>
        <FormField label="Police Report #"><Input value={form.police_report_number} onChange={set('police_report_number')} /></FormField>
        <FormField label="Latitude"><Input value={form.latitude} onChange={set('latitude')} placeholder="e.g. 0.347600" /></FormField>
        <FormField label="Longitude"><Input value={form.longitude} onChange={set('longitude')} placeholder="e.g. 32.582500" /></FormField>
      </div>
      <FormField label="Location" required><Input value={form.location} onChange={set('location')} required placeholder="e.g. Kampala-Entebbe Road, Km 12" /></FormField>
      <FormField label="Cause" required><Input value={form.cause} onChange={set('cause')} required /></FormField>
      <FormField label="Description" required><Textarea value={form.description} onChange={set('description')} required /></FormField>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
        <FormField label="Witness Name"><Input value={form.witness_name} onChange={set('witness_name')} /></FormField>
        <FormField label="Witness Contact"><Input value={form.witness_contact} onChange={set('witness_contact')} /></FormField>
      </div>
      <div style={{ display:'flex', gap:'10px', justifyContent:'flex-end', marginTop:'8px' }}>
        <Button variant="ghost" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={loading}>{loading ? 'Saving...' : (initial ? 'Update' : 'Report Accident')}</Button>
      </div>
    </form>
  );
}
