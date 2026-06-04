import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { violationsAPI } from '../../services/api';
import Button from '../../components/common/Button';
import FormField, { Input, Select, Textarea } from '../../components/forms/FormField';

const FINE_MAP = { speeding:150000, reckless:300000, drunk:500000, overloading:200000, parking:50000, no_license:400000, phone:100000, seatbelt:50000, other:100000 };

export default function ViolationForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({
    driver_name: initial?.driver_name||'', driver_license: initial?.driver_license||'',
    driver_contact: initial?.driver_contact||'', plate_number: initial?.plate_number||'',
    vehicle_type: initial?.vehicle_type||'', violation_type: initial?.violation_type||'speeding',
    location: initial?.location||'', latitude: initial?.latitude||'', longitude: initial?.longitude||'',
    date: initial?.date||new Date().toISOString().split('T')[0],
    time: initial?.time||new Date().toTimeString().slice(0,5),
    fine_amount: initial?.fine_amount||150000, description: initial?.description||'',
    status: initial?.status||'issued',
  });
  const [loading, setLoading] = useState(false);
  const set = k => e => {
    const val = e.target.value;
    if (k === 'violation_type') setForm(f => ({ ...f, [k]: val, fine_amount: FINE_MAP[val]||100000 }));
    else setForm(f => ({ ...f, [k]: val }));
  };

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true);
    try {
      if (initial?.id) { await violationsAPI.update(initial.id, form); toast.success('Updated'); }
      else { await violationsAPI.create(form); toast.success('Violation issued'); }
      onSave();
    } catch (err) { toast.error('Save failed'); } finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
        <FormField label="Driver Name" required><Input value={form.driver_name} onChange={set('driver_name')} required /></FormField>
        <FormField label="License Number" required><Input value={form.driver_license} onChange={set('driver_license')} required /></FormField>
        <FormField label="Driver Contact"><Input value={form.driver_contact} onChange={set('driver_contact')} /></FormField>
        <FormField label="Plate Number" required><Input value={form.plate_number} onChange={set('plate_number')} required /></FormField>
        <FormField label="Vehicle Type"><Input value={form.vehicle_type} onChange={set('vehicle_type')} placeholder="Car, Bus, Truck..." /></FormField>
        <FormField label="Violation Type" required>
          <Select value={form.violation_type} onChange={set('violation_type')}>
            {Object.keys(FINE_MAP).map(t => <option key={t} value={t}>{t.replace(/_/g,' ')}</option>)}
          </Select>
        </FormField>
        <FormField label="Date" required><Input type="date" value={form.date} onChange={set('date')} required /></FormField>
        <FormField label="Time" required><Input type="time" value={form.time} onChange={set('time')} required /></FormField>
        <FormField label="Fine Amount (UGX)" required><Input type="number" value={form.fine_amount} onChange={set('fine_amount')} required /></FormField>
        <FormField label="Status">
          <Select value={form.status} onChange={set('status')}>
            <option value="issued">Issued</option><option value="paid">Paid</option>
            <option value="appealed">Appealed</option><option value="cancelled">Cancelled</option>
          </Select>
        </FormField>
      </div>
      <FormField label="Location" required><Input value={form.location} onChange={set('location')} required /></FormField>
      <FormField label="Description"><Textarea value={form.description} onChange={set('description')} /></FormField>
      <div style={{ display:'flex', gap:'10px', justifyContent:'flex-end', marginTop:'8px' }}>
        <Button variant="ghost" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={loading}>{loading ? 'Saving...' : (initial ? 'Update' : 'Issue Violation')}</Button>
      </div>
    </form>
  );
}
