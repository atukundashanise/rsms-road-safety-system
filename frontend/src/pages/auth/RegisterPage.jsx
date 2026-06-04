import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../../services/api';
import { toast } from 'react-toastify';
import Button from '../../components/common/Button';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email:'', first_name:'', last_name:'', phone:'', password:'', confirm_password:'', role:'public' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await authAPI.register(form);
      toast.success('Account created! Please login.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.email?.[0] || 'Registration failed');
    } finally { setLoading(false); }
  };

  const inputStyle = { width:'100%', background:'var(--surface2)', border:'1px solid var(--border)', color:'var(--white)', padding:'10px 14px', borderRadius:'var(--radius-sm)', fontSize:'13px', outline:'none' };
  const set = k => e => setForm({...form, [k]:e.target.value});

  return (
    <div>
      <h2 style={{ fontSize:'22px', fontWeight:'800', marginBottom:'6px' }}>Create Account</h2>
      <p style={{ color:'var(--muted)', fontSize:'13px', marginBottom:'24px' }}>Register for the Road Safety System</p>
      <form onSubmit={handleSubmit}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'12px' }}>
          <div><label style={{ display:'block', fontSize:'11px', color:'var(--muted)', marginBottom:'5px', fontWeight:'600', textTransform:'uppercase' }}>First Name</label><input required value={form.first_name} onChange={set('first_name')} style={inputStyle} /></div>
          <div><label style={{ display:'block', fontSize:'11px', color:'var(--muted)', marginBottom:'5px', fontWeight:'600', textTransform:'uppercase' }}>Last Name</label><input required value={form.last_name} onChange={set('last_name')} style={inputStyle} /></div>
        </div>
        <div style={{ marginBottom:'12px' }}><label style={{ display:'block', fontSize:'11px', color:'var(--muted)', marginBottom:'5px', fontWeight:'600', textTransform:'uppercase' }}>Email</label><input type="email" required value={form.email} onChange={set('email')} style={inputStyle} /></div>
        <div style={{ marginBottom:'12px' }}><label style={{ display:'block', fontSize:'11px', color:'var(--muted)', marginBottom:'5px', fontWeight:'600', textTransform:'uppercase' }}>Phone</label><input value={form.phone} onChange={set('phone')} style={inputStyle} /></div>
        <div style={{ marginBottom:'12px' }}><label style={{ display:'block', fontSize:'11px', color:'var(--muted)', marginBottom:'5px', fontWeight:'600', textTransform:'uppercase' }}>Role</label>
          <select value={form.role} onChange={set('role')} style={inputStyle}>
            <option value="public">Public User</option>
            <option value="driver">Driver</option>
            <option value="transport">Transport Company</option>
          </select>
        </div>
        <div style={{ marginBottom:'12px' }}><label style={{ display:'block', fontSize:'11px', color:'var(--muted)', marginBottom:'5px', fontWeight:'600', textTransform:'uppercase' }}>Password</label><input type="password" required value={form.password} onChange={set('password')} style={inputStyle} /></div>
        <div style={{ marginBottom:'20px' }}><label style={{ display:'block', fontSize:'11px', color:'var(--muted)', marginBottom:'5px', fontWeight:'600', textTransform:'uppercase' }}>Confirm Password</label><input type="password" required value={form.confirm_password} onChange={set('confirm_password')} style={inputStyle} /></div>
        <Button type="submit" disabled={loading} style={{ width:'100%', padding:'12px', fontSize:'14px' }}>{loading ? 'Creating...' : 'Create Account'}</Button>
      </form>
    </div>
  );
}
