import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import StatusBadge from '../components/StatusBadge';

const colors = ['#4f46e5', '#7c3aed', '#0891b2', '#16a34a', '#dc2626', '#64748b'];

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [activity, setActivity] = useState([]);
  const [recent, setRecent] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      api.get('/dashboard/stats'),
      api.get('/dashboard/monthly-activity'),
      api.get('/dashboard/recent-applications'),
      api.get('/interviews'),
    ]).then(([statsResponse, activityResponse, recentResponse, interviewResponse]) => {
      setStats(statsResponse.data.stats);
      setActivity(activityResponse.data.activity);
      setRecent(recentResponse.data.applications);
      setInterviews(interviewResponse.data.upcoming || []);
    }).catch((err) => setError(err.response?.data?.message || 'Could not load dashboard'));
  }, []);

  if (error) return <section className="page"><ErrorMessage message={error} /></section>;
  if (!stats) return <LoadingSpinner />;

  const distribution = Object.entries(stats.statusDistribution || {}).map(([name, value]) => ({ name, value }));
  const nextInterview = interviews[0];

  return (
    <section className="page">
      <div className="page-heading"><div><p className="eyebrow">Overview</p><h1>Good to see you</h1><p className="page-subtitle">Here is the progress across your job search.</p></div><Link className="button" to="/applications/new">+ Quick add</Link></div>
      <div className="stats-grid">
        {[
          ['Total applications', stats.total, '▦'],
          ['Active pipeline', stats.applied + stats.shortlisted, '↗'],
          ['Interviews', stats.interviewsScheduled ?? stats.interviews, '◷'],
          ['Offers', stats.offers, '✓'],
          ['Deadlines in 7 days', stats.deadlineSoon, '⌛'],
          ['Offer conversion', `${stats.offerConversion ?? 0}%`, '◎'],
        ].map(([label, value, icon]) => <article className="stat-card premium-stat" key={label}><div className="stat-icon">{icon}</div><div><span>{label}</span><strong>{value}</strong></div></article>)}
      </div>
      {nextInterview && (
        <article className="next-interview">
          <div className="interview-date"><strong>{new Date(nextInterview.interviewDate).getDate()}</strong><span>{new Date(nextInterview.interviewDate).toLocaleString('en-US', { month: 'short' })}</span></div>
          <div><p>Next interview</p><h2>{nextInterview.companyName} · {nextInterview.jobRole}</h2><span>{new Date(nextInterview.interviewDate).toLocaleString([], { weekday: 'short', hour: '2-digit', minute: '2-digit' })}</span></div>
          <Link to="/interviews" className="button secondary">View prep</Link>
        </article>
      )}
      <div className="charts-grid">
        <article className="chart-card"><h2>Application status</h2><ResponsiveContainer width="100%" height={260}><PieChart><Pie data={distribution} dataKey="value" nameKey="name" outerRadius={90}>{distribution.map((entry, index) => <Cell key={entry.name} fill={colors[index % colors.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></article>
        <article className="chart-card"><h2>Monthly activity</h2><ResponsiveContainer width="100%" height={260}><BarChart data={activity}><XAxis dataKey="month" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="count" fill="#4f46e5" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></article>
      </div>
      <article className="table-card"><h2>Recent applications</h2>{recent.length ? <table><thead><tr><th>Company</th><th>Role</th><th>Status</th></tr></thead><tbody>{recent.map((item) => <tr key={item._id}><td><Link to={`/applications/${item._id}`}>{item.companyName}</Link></td><td>{item.jobRole}</td><td><StatusBadge status={item.status} /></td></tr>)}</tbody></table> : <p>No recent applications.</p>}</article>
    </section>
  );
}
