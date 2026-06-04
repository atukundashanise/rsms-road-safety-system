import React, { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { paymentsAPI, violationsAPI } from '../../services/api';
import { formatDate, formatCurrency } from '../../utils/helpers';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import SearchBar from '../../components/common/SearchBar';
import FormField, { Input, Select } from '../../components/forms/FormField';

const COLS = [
  { key:'payment_reference', label:'Reference' },
  { key:'amount', label:'Amount', render: v => formatCurrency(v) },
  { key:'payment_method', label:'Method', render: v => <Badge status="active" label={v?.replace(/_/g,' ')} /> },
  { key:'status', label:'Status', render: v => <Badge status={v} label={v} /> },
  { key:'transaction_id', label:'Transaction ID' },
  { key:'paid_at', label:'Paid At', render: v => formatDate(v) },
  { key:'created_at', label:'Created', render: v => formatDate(v) },
];

export default function PaymentsPage() {
  const [items, setItems] = useState([]); const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(''); const [showForm, setShowForm] = useState(false);
  const [page, setPage] = useState(1); const [total, setTotal] = useState(0);
  const [confirmId, setConfirmId] = useState(null); const [txnId, setTxnId] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try { const { data } = await paymentsAPI.list({ search, page }); setItems(data.results||data); setTotal(data.count||0); }
    catch { toast.error('Failed to load'); } finally { setLoading(false); }
  }, [search, page]);

  useEffect(() => { load(); }, [load]);

  const handleConfirm = async () => {
    try { await paymentsAPI.confirm(confirmId, { transaction_id: txnId }); toast.success('Payment confirmed'); setConfirmId(null); setTxnId(''); load(); }
    catch { toast.error('Failed'); }
  };

  return (
    <div>
      <PageHeader title="💳 Payments" subtitle={`${total} payment records`}
        actions={<Button onClick={() => setShowForm(true)}>+ Record Payment</Button>} />
      <Card>
        <div style={{ display:'flex', gap:'12px', marginBottom:'16px' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search by reference, transaction ID..." style={{ flex:1 }} />
        </div>
        {loading ? <p style={{ color:'var(--muted)', padding:'20px', textAlign:'center' }}>Loading...</p> : (
          <Table columns={[...COLS, { key:'id', label:'', render:(v,row) => (
            row.status === 'pending' && <Button variant="success" size="sm" onClick={() => { setConfirmId(row.id); }}>Confirm</Button>
          )}]} data={items} />
        )}
        <div style={{ display:'flex', justifyContent:'space-between', marginTop:'16px', fontSize:'12px', color:'var(--muted)' }}>
          <span>Total: {total}</span>
          <div style={{ display:'flex', gap:'8px' }}>
            <Button variant="ghost" size="sm" onClick={() => setPage(p => Math.max(1,p-1))} disabled={page===1}>← Prev</Button>
            <span style={{ padding:'6px 12px' }}>Page {page}</span>
            <Button variant="ghost" size="sm" onClick={() => setPage(p => p+1)} disabled={items.length<20}>Next →</Button>
          </div>
        </div>
      </Card>

      {/* Confirm Payment Modal */}
      <Modal open={!!confirmId} onClose={() => setConfirmId(null)} title="Confirm Payment" width={400}>
        <FormField label="Transaction ID"><Input value={txnId} onChange={e => setTxnId(e.target.value)} placeholder="Enter transaction reference" /></FormField>
        <div style={{ display:'flex', gap:'10px', justifyContent:'flex-end', marginTop:'16px' }}>
          <Button variant="ghost" onClick={() => setConfirmId(null)}>Cancel</Button>
          <Button variant="success" onClick={handleConfirm}>Confirm Payment</Button>
        </div>
      </Modal>

      {/* New Payment Form */}
      <Modal open={showForm} onClose={() => setShowForm(false)} title="Record New Payment" width={480}>
        <PaymentForm onSave={() => { setShowForm(false); load(); }} onCancel={() => setShowForm(false)} />
      </Modal>
    </div>
  );
}

function PaymentForm({ onSave, onCancel }) {
  const [form, setForm] = useState({ amount:'', payment_method:'mobile_money', notes:'' });
  const [loading, setLoading] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true);
    try { await paymentsAPI.create(form); toast.success('Payment recorded'); onSave(); }
    catch { toast.error('Save failed'); } finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormField label="Amount (UGX)" required><Input type="number" value={form.amount} onChange={set('amount')} required /></FormField>
      <FormField label="Payment Method">
        <Select value={form.payment_method} onChange={set('payment_method')}>
          <option value="mobile_money">Mobile Money</option><option value="visa">Visa</option>
          <option value="mastercard">Mastercard</option><option value="paypal">PayPal</option><option value="cash">Cash</option>
        </Select>
      </FormField>
      <FormField label="Notes"><Input value={form.notes} onChange={set('notes')} /></FormField>
      <div style={{ display:'flex', gap:'10px', justifyContent:'flex-end', marginTop:'8px' }}>
        <Button variant="ghost" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Record Payment'}</Button>
      </div>
    </form>
  );
}
