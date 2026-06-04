import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { driversAPI } from '../../services/api';
import Button from '../../components/common/Button';
import FormField, { Input, Select } from '../../components/forms/FormField';

export default function DriverForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({
    first_name: initial?.first_name||'', last_name: initial?.last_name||'',
    national_id: initial?.national_id||'', license_number: initial?.license_number||'',
    license_category: initial?.license_category||'B',
    license_issue_date: initial?.license_issue_date||'', license_expiry_date: initial?.license_expiry_date||'',
    date_of_birth: initial?.date_of_birth||'', phone: initial?.phone||'', email: initial?.email||'',
    address: initial?.address||'', district: initial?.district||'', blood_type: initial?.blood_type||'',
    status: initial?.status||'active',
  });
  const [loading, setLoading] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true);
    try {
      if (initial?.id) { await driversAPI.update(initial.id, form); toast.success('Driver updated'); }
      else { await driversAPI.create(form); toast.success('Driver registered'); }
      onSave();
    } catch (err) {
      const msg = err.response?.data;
      toast.error(msg?.license_number?.[0] || msg?.national_id?.[0] || 'Save failed');
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
        <FormField label="First Name" required><Input value={form.first_name} onChange={set('first_name')} required /></FormField>
        <FormField label="Last Name" required><Input value={form.last_name} onChange={set('last_name')} required /></FormField>
        <FormField label="National ID" required><Input value={form.national_id} onChange={set('national_id')} required /></FormField>
        <FormField label="Date of Birth" required><Input type="date" value={form.date_of_birth} onChange={set('date_of_birth')} required /></FormField>
        <FormField label="License Number" required><Input value={form.license_number} onChange={set('license_number')} required /></FormField>
        <FormField label="License Category" required>
          <Select value={form.license_category} onChange={set('license_category')}>
            {['A','B','C','D','E'].map(c => <option key={c} value={c}>Class {c}</option>)}
          </Select>
        </FormField>
        <FormField label="Issue Date" required><Input type="date" value={form.license_issue_date} onChange={set('license_issue_date')} required /></FormField>
        <FormField label="Expiry Date" required><Input type="date" value={form.license_expiry_date} onChange={set('license_expiry_date')} required /></FormField>
        <FormField label="Phone" required><Input value={form.phone} onChange={set('phone')} required /></FormField>
        <FormField label="Email"><Input type="email" value={form.email} onChange={set('email')} /></FormField>
        <FormField label="Blood Type"><Input value={form.blood_type} onChange={set('blood_type')} placeholder="A+, B-, O+..." /></FormField>
        <FormField label="Status">
          <Select value={form.status} onChange={set('status')}>
            <option value="active">Active</option><option value="suspended">Suspended</option>
            <option value="expired">Expired</option><option value="revoked">Revoked</option>
          </Select>
        </FormField>
        <FormField label="District" required><Input value={form.district} onChange={set('district')} required /></FormField>
        <FormField label="Address" required><Input value={form.address} onChange={set('address')} required /></FormField>
      </div>
      <div style={{ display:'flex', gap:'10px', justifyContent:'flex-end', marginTop:'8px' }}>
        <Button variant="ghost" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={loading}>{loading ? 'Saving...' : (initial ? 'Update Driver' : 'Register Driver')}</Button>
      </div>
    </form>
  );
}
