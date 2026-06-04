import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { vehiclesAPI } from '../../services/api';
import Button from '../../components/common/Button';
import FormField, { Input, Select } from '../../components/forms/FormField';

export default function VehicleForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({
    registration_number: initial?.registration_number||'', vehicle_type: initial?.vehicle_type||'car',
    make: initial?.make||'', model: initial?.model||'', year: initial?.year||new Date().getFullYear(),
    color: initial?.color||'', chassis_number: initial?.chassis_number||'',
    engine_number: initial?.engine_number||'', owner_name: initial?.owner_name||'',
    owner_contact: initial?.owner_contact||'', owner_address: initial?.owner_address||'',
    insurance_company: initial?.insurance_company||'', insurance_policy: initial?.insurance_policy||'',
    insurance_expiry: initial?.insurance_expiry||'', inspection_date: initial?.inspection_date||'',
    inspection_expiry: initial?.inspection_expiry||'', status: initial?.status||'active',
  });
  const [loading, setLoading] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true);
    try {
      if (initial?.id) { await vehiclesAPI.update(initial.id, form); toast.success('Updated'); }
      else { await vehiclesAPI.create(form); toast.success('Vehicle registered'); }
      onSave();
    } catch (err) { toast.error(err.response?.data?.registration_number?.[0] || 'Save failed'); }
    finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
        <FormField label="Registration Number" required><Input value={form.registration_number} onChange={set('registration_number')} required placeholder="UAA 123B" /></FormField>
        <FormField label="Type" required>
          <Select value={form.vehicle_type} onChange={set('vehicle_type')}>
            {['car','bus','truck','motorcycle','taxi','minibus','other'].map(t => <option key={t} value={t}>{t}</option>)}
          </Select>
        </FormField>
        <FormField label="Make" required><Input value={form.make} onChange={set('make')} required placeholder="Toyota" /></FormField>
        <FormField label="Model" required><Input value={form.model} onChange={set('model')} required placeholder="Corolla" /></FormField>
        <FormField label="Year" required><Input type="number" value={form.year} onChange={set('year')} required /></FormField>
        <FormField label="Color"><Input value={form.color} onChange={set('color')} /></FormField>
        <FormField label="Chassis Number" required><Input value={form.chassis_number} onChange={set('chassis_number')} required /></FormField>
        <FormField label="Engine Number" required><Input value={form.engine_number} onChange={set('engine_number')} required /></FormField>
        <FormField label="Owner Name" required><Input value={form.owner_name} onChange={set('owner_name')} required /></FormField>
        <FormField label="Owner Contact" required><Input value={form.owner_contact} onChange={set('owner_contact')} required /></FormField>
        <FormField label="Insurance Company"><Input value={form.insurance_company} onChange={set('insurance_company')} /></FormField>
        <FormField label="Insurance Expiry"><Input type="date" value={form.insurance_expiry} onChange={set('insurance_expiry')} /></FormField>
        <FormField label="Inspection Date"><Input type="date" value={form.inspection_date} onChange={set('inspection_date')} /></FormField>
        <FormField label="Inspection Expiry"><Input type="date" value={form.inspection_expiry} onChange={set('inspection_expiry')} /></FormField>
        <FormField label="Status">
          <Select value={form.status} onChange={set('status')}>
            <option value="active">Active</option><option value="suspended">Suspended</option>
            <option value="stolen">Reported Stolen</option><option value="deregistered">Deregistered</option>
          </Select>
        </FormField>
      </div>
      <FormField label="Owner Address" required><Input value={form.owner_address} onChange={set('owner_address')} required /></FormField>
      <div style={{ display:'flex', gap:'10px', justifyContent:'flex-end', marginTop:'8px' }}>
        <Button variant="ghost" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={loading}>{loading ? 'Saving...' : (initial ? 'Update' : 'Register Vehicle')}</Button>
      </div>
    </form>
  );
}
