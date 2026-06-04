import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { authAPI, accidentsAPI, violationsAPI, reportsAPI } from '../../services/api';
import StatCard from '../../components/common/StatCard';
import Card from '../../components/common/Card';
import PageHeader from '../../components/common/PageHeader';

const COLORS = ['#f0b429','#e63946','#22c55e','#3b82f6','#a855f7','#f97316'];

export default function DashboardPage() {
  const { user } = useSelector(s => s.auth);
  const [stats, setStats] = useState({});
  const [accidentStats, setAccidentStats] = useState({});
  const [violations, setViolations] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      authAPI.dashboardStats().then(r => setStats(r.data)),
      accidentsAPI.statistics().then(r => setAccidentStats(r.data)),
      violationsAPI.statistics().then(r => setViolations(r.data)),
    ]).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ color:'var(--muted)', padding:'40px', textAlign:'center' }}>Loading dashboard...</div>;

  return (
    <div>
      <PageHeader title={`Welcome back, ${user?.first_name || 'User'} 👋`} subtitle="Road Safety Management System — Real-time overview" />

      {/* Stat Cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px, 1fr))', gap:'16px', marginBottom:'24px' }}>
        <StatCard label="Total Accidents" value={stats.total_accidents ?? 0} icon="🚨" color="var(--red)" />
        <StatCard label="Active Incidents" value={stats.active_incidents ?? 0} icon="🔴" color="var(--orange)" />
        <StatCard label="Violations" value={stats.total_violations ?? 0} icon="⚖️" color="var(--yellow)" />
        <StatCard label="Registered Vehicles" value={stats.registered_vehicles ?? 0} icon="🚗" color="var(--blue)" />
        <StatCard label="Registered Drivers" value={stats.registered_drivers ?? 0} icon="🪪" color="var(--cyan)" />
        <StatCard label="Open Hazards" value={stats.open_hazards ?? 0} icon="⚠️" color="var(--orange)" />
        <StatCard label="Emergency Active" value={stats.active_emergency ?? 0} icon="🚑" color="var(--red)" />
        <StatCard label="Pending Reports" value={stats.pending_reports ?? 0} icon="📋" color="var(--purple)" />
      </div>

      {/* Charts Row 1 */}
      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:'16px', marginBottom:'16px' }}>
        <Card title="Monthly Accident Trend">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={accidentStats.monthly || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fill:'var(--muted)', fontSize:11 }} />
              <YAxis tick={{ fill:'var(--muted)', fontSize:11 }} />
              <Tooltip contentStyle={{ background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:'8px', fontSize:'12px' }} />
              <Line type="monotone" dataKey="count" stroke="var(--red)" strokeWidth={2} dot={{ fill:'var(--red)', r:3 }} name="Accidents" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Accidents by Severity">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={accidentStats.by_severity || []} dataKey="count" nameKey="severity" cx="50%" cy="50%" outerRadius={80} label={({ severity, percent }) => `${severity} ${(percent*100).toFixed(0)}%`} labelStyle={{ fontSize:10 }}>
                {(accidentStats.by_severity || []).map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:'8px', fontSize:'12px' }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px' }}>
        <Card title="Violations by Type">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={(violations.by_type || []).slice(0,6)} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis type="number" tick={{ fill:'var(--muted)', fontSize:11 }} />
              <YAxis type="category" dataKey="violation_type" tick={{ fill:'var(--muted)', fontSize:10 }} width={90} />
              <Tooltip contentStyle={{ background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:'8px', fontSize:'12px' }} />
              <Bar dataKey="count" fill="var(--yellow)" radius={[0,4,4,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Violation Status">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={violations.by_status || []} dataKey="count" nameKey="status" cx="50%" cy="50%" outerRadius={75} label={({ status, percent }) => `${status} ${(percent*100).toFixed(0)}%`} labelStyle={{ fontSize:10 }}>
                {(violations.by_status || []).map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:'8px', fontSize:'12px' }} />
              <Legend wrapperStyle={{ fontSize:'11px', color:'var(--muted)' }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
