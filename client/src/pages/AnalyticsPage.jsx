import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function AnalyticsPage() {
  const [stats, setStats] = useState(null);
  const [activity, setActivity] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.get('/dashboard/stats'), api.get('/dashboard/monthly-activity')])
      .then(([statsResponse, activityResponse]) => { setStats(statsResponse.data.stats); setActivity(activityResponse.data.activity); })
      .catch((err) => setError(err.response?.data?.message || 'Could not load analytics'));
  }, []);

  if (error) return <section className="page"><ErrorMessage message={error} /></section>;
  if (!stats) return <LoadingSpinner />;
  const distribution = Object.entries(stats.statusDistribution || {}).map(([name, value]) => ({ name, value }));
  const interviewConversion = stats.interviews ? Math.round((stats.offers / stats.interviews) * 100) : 0;
  const colors = ['#4f46e5', '#7c3aed', '#0891b2', '#16a34a', '#dc2626', '#64748b'];

  return (
    <section className="page">
      <div className="page-heading"><div><p className="eyebrow">Performance</p><h1>Analytics</h1></div></div>
      <div className="stats-grid"><article className="stat-card"><span>Interview conversion</span><strong>{interviewConversion}%</strong></article><article className="stat-card"><span>Interviews</span><strong>{stats.interviews}</strong></article><article className="stat-card"><span>Offers</span><strong>{stats.offers}</strong></article></div>
      <div className="charts-grid">
        <article className="chart-card"><h2>Application statuses</h2><ResponsiveContainer width="100%" height={300}><PieChart><Pie data={distribution} dataKey="value" nameKey="name" outerRadius={100}>{distribution.map((item, index) => <Cell key={item.name} fill={colors[index % colors.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></article>
        <article className="chart-card"><h2>Monthly applications</h2><ResponsiveContainer width="100%" height={300}><BarChart data={activity}><XAxis dataKey="month" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="count" fill="#4f46e5" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></article>
      </div>
    </section>
  );
}
