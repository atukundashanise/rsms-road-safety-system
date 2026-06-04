import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { authAPI } from '../../services/api';
import { loadUser } from '../../redux/slices/authSlice';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import FormField, { Input, Select } from '../../components/forms/FormField';
import Badge from '../../components/common/Badge';

export default function ProfilePage() {
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);
  const [form, setForm] = useState({ first_name: user?.first_name||'', last_name: user?.last_name||'', phone: user?.phone||'', address: user?.address||'', district: user?.district||'' });
  const [pwForm, setPwForm] = useState({ old_password:'', new_password:'', confirm_password:'' });
  const [loading, setLoading] = useState(false); const [pwLoading, setPwLoading] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const setPw = k => e => setPwForm(f => ({ ...f, [k]: e.target.value }));

  const handleProfile = async e => {
    e.preventDefault(); setLoading(true);
    try { await authAPI.updateProfile(form); dispatch(loadUser()); toast.success('Profile updated'); }
    catch { toast.error('Update failed'); } finally { setLoading(false); }
  };

  const handlePassword = async e => {
    e.preventDefault();
    if (pwForm.new_password !== pwForm.confirm_password) { toast.error('Passwords do not match'); return; }
    setPwLoading(true);
    try { await authAPI.changePassword(pwForm); toast.success('Password changed'); setPwForm({ old_password:'', new_password:'', confirm_password:'' }); }
    catch (err) { toast.error(err.response?.data?.error || 'Change failed'); } finally { setPwLoading(false); }
  };

  return (
    <div>
      <PageHeader title="👤 My Profile" subtitle="Manage your account information" />
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'20px' }}>
        {/* Profile Info */}
        <Card title="Personal Information">
          <div style={{ display:'flex', alignItems:'center', gap:'16px', marginBottom:'20px', padding:'16px', background:'var(--surface2)', borderRadius:'8px' }}>
            <div style={{ width:'56px', height:'56px', borderRadius:'50%', background:'var(--yellow)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'24px', flexShrink:0 }}>👤</div>
            <div>
              <div style={{ fontWeight:'700', fontSize:'16px' }}>{user?.first_name} {user?.last_name}</div>
              <div style={{ fontSize:'12px', color:'var(--muted)', marginTop:'2px' }}>{user?.email}</div>
              <div style={{ marginTop:'6px' }}><Badge status={user?.role} label={user?.role} /></div>
            </div>
          </div>
          <form onSubmit={handleProfile}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
              <FormField label="First Name"><Input value={form.first_name} onChange={set('first_name')} /></FormField>
              <FormField label="Last Name"><Input value={form.last_name} onChange={set('last_name')} /></FormField>
            </div>
            <FormField label="Phone"><Input value={form.phone} onChange={set('phone')} /></FormField>
            <FormField label="District"><Input value={form.district} onChange={set('district')} /></FormField>
            <FormField label="Address"><Input value={form.address} onChange={set('address')} /></FormField>
            <Button type="submit" disabled={loading} style={{ marginTop:'8px' }}>{loading ? 'Saving...' : 'Update Profile'}</Button>
          </form>
        </Card>

        {/* Change Password */}
        <Card title="Change Password">
          <form onSubmit={handlePassword}>
            <FormField label="Current Password"><Input type="password" value={pwForm.old_password} onChange={setPw('old_password')} required /></FormField>
            <FormField label="New Password"><Input type="password" value={pwForm.new_password} onChange={setPw('new_password')} required /></FormField>
            <FormField label="Confirm New Password"><Input type="password" value={pwForm.confirm_password} onChange={setPw('confirm_password')} required /></FormField>
            <Button type="submit" disabled={pwLoading} style={{ marginTop:'8px' }}>{pwLoading ? 'Changing...' : 'Change Password'}</Button>
          </form>
          <div style={{ marginTop:'24px', padding:'14px', background:'var(--surface2)', borderRadius:'8px', fontSize:'12px', color:'var(--muted)' }}>
            <div style={{ fontWeight:'600', color:'var(--white)', marginBottom:'8px' }}>Account Details</div>
            <div>Email: {user?.email}</div>
            <div style={{ marginTop:'4px' }}>Role: {user?.role}</div>
            <div style={{ marginTop:'4px' }}>Member since: {user?.date_joined ? new Date(user.date_joined).toLocaleDateString() : '—'}</div>
          </div>
        </Card>
      </div>
    </div>
  );
}
