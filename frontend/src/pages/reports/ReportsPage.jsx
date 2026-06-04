import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { reportsAPI, accidentsAPI, violationsAPI } from '../../services/api';
import { formatCurrency } from '../../utils/helpers';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import StatCard from '../../components/common/StatCard';
import Button from '../../components/common/Button';

const COLORS = ['#f0b429','#e63946','#22c55e','#3b82f6','#a855f7','#f97316','#06b6d4'];

export default function ReportsPage() {
  const [data, setData] = useState(null); const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportsAPI.summary().then(r => setData(r.data)).catch(() => toast.error('Failed to load reports')).finally(() => setLoading(false));
  }, []);

  const exportCSV = (rows, filename) => {
    if (!rows?.length) return;
    const headers = Object.keys(rows[0]).join(',');
    const body = rows.map(r => Object.values(r).join(',')).join('
');
    const blob = new Blob([headers + '
' + body], { type:'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) return <p style={{ color:'var(--muted)', padding:'40px', textAlign:'center' }}>Loading reports...</p>;

  return (
    <div>
      <PageHeader title="📈 Reports & Analytics" subtitle="System-wide statistics and insights"
        actions={
          <div style={{ display:'flex', gap:'8px' }}>
            <Button variant="ghost" size="sm" onClick={() => exportCSV(data?.monthly_accidents, 'accidents.csv')}>Export Accidents CSV</Button>
            <Button variant="ghost" size="sm" onClick={() => exportCSV(data?.violations_by_type, 'violations.csv')}>Export Violations CSV</Button>
          </div>
        } />

      {/* Summary Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:'14px', marginBottom:'24px' }}>
        <StatCard label="Total Accidents" value={(data?.monthly_accidents||[]).reduce((a,b) => a+b.count, 0)} icon="🚨" color="var(--red)" />
        <StatCard label="Total Violations" value={(data?.violations_by_type||[]).reduce((a,b) => a+b.count, 0)} icon="⚖️" color="var(--yellow)" />
        <StatCard label="Open Hazards" value={(data?.hazards_by_type||[]).reduce((a,b) => a+b.count, 0)} icon="⚠️" color="var(--orange)" />
        <StatCard label="Revenue Collected" value={formatCurrency(data?.revenue)} icon="💰" color="var(--green)" />
      </div>

      {/* Charts Row 1 */}
      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:'16px', marginBottom:'16px' }}>
        <Card title="12-Month Accident Trend" action={<Button variant="ghost" size="sm" onClick={() => exportCSV(data?.monthly_accidents,'monthly.csv')}>Export</Button>}>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={data?.monthly_accidents||[]}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fill:'var(--muted)', fontSize:10 }} />
              <YAxis tick={{ fill:'var(--muted)', fontSize:11 }} />
              <Tooltip contentStyle={{ background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:'8px', fontSize:'12px' }} />
              <Line type="monotone" dataKey="count" stroke="var(--red)" strokeWidth={2} dot={{ r:3, fill:'var(--red)' }} name="Accidents" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Accidents by Severity">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={data?.accidents_by_severity||[]} dataKey="count" nameKey="severity" cx="50%" cy="50%" outerRadius={85} label={({severity,percent}) => `${(percent*100).toFixed(0)}%`} labelStyle={{ fontSize:11 }}>
                {(data?.accidents_by_severity||[]).map((_,i) => <Cell key={i} fill={COLORS[i%COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:'8px', fontSize:'12px' }} />
              <Legend wrapperStyle={{ fontSize:'11px', color:'var(--muted)' }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px', marginBottom:'16px' }}>
        <Card title="Violations by Type">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data?.violations_by_type||[]} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis type="number" tick={{ fill:'var(--muted)', fontSize:11 }} />
              <YAxis type="category" dataKey="violation_type" tick={{ fill:'var(--muted)', fontSize:10 }} width={110} />
              <Tooltip contentStyle={{ background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:'8px', fontSize:'12px' }} />
              <Bar dataKey="count" fill="var(--yellow)" radius={[0,4,4,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Hazards by Type">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data?.hazards_by_type||[]}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="hazard_type" tick={{ fill:'var(--muted)', fontSize:10 }} />
              <YAxis tick={{ fill:'var(--muted)', fontSize:11 }} />
              <Tooltip contentStyle={{ background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:'8px', fontSize:'12px' }} />
              <Bar dataKey="count" fill="var(--orange)" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
