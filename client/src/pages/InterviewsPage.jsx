import { useEffect, useState } from 'react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function InterviewsPage() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('upcoming');
  const [upcoming, setUpcoming] = useState([]);
  const [completed, setCompleted] = useState([]);

  const load = () => api.get('/interviews')
    .then(({ data }) => {
      setInterviews(data.interviews || []);
      setUpcoming(data.upcoming || data.interviews || []);
      setCompleted(data.completed || []);
    })
    .catch((err) => setError(err.response?.data?.message || 'Could not load interviews'))
    .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const saveNotes = async (id, interviewNotes) => {
    try { await api.put(`/interviews/${id}`, { interviewNotes }); await load(); }
    catch (err) { setError(err.response?.data?.message || 'Could not update interview'); }
  };

  if (loading) return <LoadingSpinner />;
  return (
    <section className="page">
      <div className="page-heading"><div><p className="eyebrow">Schedule</p><h1>Interview Center</h1><p className="page-subtitle">Prepare, document and learn from every conversation.</p></div></div>
      <ErrorMessage message={error} />
      <div className="tab-row">
        <button className={activeTab === 'upcoming' ? 'active' : ''} onClick={() => setActiveTab('upcoming')}>Upcoming <span>{upcoming.length}</span></button>
        <button className={activeTab === 'completed' ? 'active' : ''} onClick={() => setActiveTab('completed')}>Completed <span>{completed.length}</span></button>
      </div>
      {(activeTab === 'upcoming' ? upcoming : completed).length === 0 ? <div className="empty-state"><strong>{activeTab === 'upcoming' ? 'No upcoming interviews' : 'No completed interviews yet'}</strong><span>{activeTab === 'upcoming' ? 'New interviews will appear here automatically.' : 'Completed conversations will stay organized here.'}</span></div> : (activeTab === 'upcoming' ? upcoming : completed).map((item) => (
        <article className="interview-card" key={item._id}>
          <div className="interview-main"><div className="company-monogram">{item.companyName?.charAt(0)?.toUpperCase()}</div><div><p className="eyebrow">{item.jobRole}</p><h2>{item.companyName}</h2><strong>{new Date(item.interviewDate).toLocaleString([], { weekday: 'long', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</strong></div></div>
          <div className="prep-panel">
            <div className="prep-title"><strong>Interview notes</strong><span>Autosaved on blur</span></div>
            <textarea defaultValue={item.interviewNotes || ''} onBlur={(event) => saveNotes(item._id, event.target.value)} placeholder="Add questions, preparation notes and recruiter details..." aria-label={`Notes for ${item.companyName}`} />
          </div>
        </article>
      ))}
    </section>
  );
}
