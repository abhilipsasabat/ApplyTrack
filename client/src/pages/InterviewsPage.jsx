import { useEffect, useState } from 'react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function InterviewsPage() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => api.get('/interviews')
    .then(({ data }) => setInterviews(data.interviews))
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
      <div className="page-heading"><div><p className="eyebrow">Schedule</p><h1>Interviews</h1></div></div>
      <ErrorMessage message={error} />
      {interviews.length === 0 ? <div className="empty-state">No interviews scheduled.</div> : interviews.map((item) => (
        <article className="interview-card" key={item._id}>
          <div><h2>{item.companyName}</h2><p>{item.jobRole}</p><strong>{new Date(item.interviewDate).toLocaleString()}</strong></div>
          <textarea defaultValue={item.interviewNotes || ''} onBlur={(event) => saveNotes(item._id, event.target.value)} aria-label={`Notes for ${item.companyName}`} />
        </article>
      ))}
    </section>
  );
}
