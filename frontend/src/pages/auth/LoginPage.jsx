import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../../redux/slices/authSlice';
import { toast } from 'react-toastify';
import Button from '../../components/common/Button';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector(s => s.auth);
  const [form, setForm] = useState({ email:'', password:'' });

  const handleSubmit = async e => {
    e.preventDefault();
    const result = await dispatch(loginUser(form));
    if (loginUser.fulfilled.match(result)) {
      toast.success('Welcome back!');
      navigate('/dashboard');
    } else {
      toast.error(result.payload?.detail || 'Login failed');
    }
  };

  return (
    <div>
      <h2 style={{ fontSize:'22px', fontWeight:'800', marginBottom:'6px' }}>Sign In</h2>
      <p style={{ color:'var(--muted)', fontSize:'13px', marginBottom:'24px' }}>Access the Road Safety Management System</p>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom:'16px' }}>
          <label style={{ display:'block', fontSize:'11px', fontWeight:'600', color:'var(--muted)', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.5px' }}>Email</label>
          <input type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} required placeholder="admin@rsms.ug"
            style={{ width:'100%', background:'var(--surface2)', border:'1px solid var(--border)', color:'var(--white)', padding:'11px 14px', borderRadius:'var(--radius-sm)', fontSize:'14px', outline:'none' }} />
        </div>
        <div style={{ marginBottom:'24px' }}>
          <label style={{ display:'block', fontSize:'11px', fontWeight:'600', color:'var(--muted)', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.5px' }}>Password</label>
          <input type="password" value={form.password} onChange={e => setForm({...form, password:e.target.value})} required placeholder="••••••••"
            style={{ width:'100%', background:'var(--surface2)', border:'1px solid var(--border)', color:'var(--white)', padding:'11px 14px', borderRadius:'var(--radius-sm)', fontSize:'14px', outline:'none' }} />
        </div>
        <Button type="submit" disabled={loading} style={{ width:'100%', padding:'12px', fontSize:'14px' }}>
          {loading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>
      <div style={{ marginTop:'20px', textAlign:'center', fontSize:'13px', color:'var(--muted)' }}>
        <div style={{ marginTop:'12px', padding:'12px', background:'var(--surface2)', borderRadius:'var(--radius-sm)', fontSize:'11px', fontFamily:'monospace' }}>
          <strong style={{ color:'var(--yellow)' }}>Demo:</strong> admin@rsms.ug / Admin@1234
        </div>
      </div>
    </div>
  );
}
