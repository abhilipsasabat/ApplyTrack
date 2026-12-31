import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ApplicationForm from '../components/ApplicationForm';
import ConfirmDialog from '../components/ConfirmDialog';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import StatusBadge from '../components/StatusBadge';
import { createApplication, deleteApplication, getApplications } from '../services/applicationService';

export function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });
  const [params, setParams] = useState({ search: '', status: '', jobType: '', workMode: '', sort: 'newest', page: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  const load = useCallback(async () => {
    try {
      const { data } = await getApplications(params);
      setApplications(data.applications);
      setPagination(data.pagination);
      setError('');
    } catch (err) { setError(err.response?.data?.message || 'Could not load applications'); }
    finally { setLoading(false); }
  }, [params]);

  useEffect(() => {
    let active = true;
    getApplications(params).then(({ data }) => {
      if (!active) return;
      setApplications(data.applications);
      setPagination(data.pagination);
      setError('');
    }).catch((err) => {
      if (active) setError(err.response?.data?.message || 'Could not load applications');
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [params]);

  const confirmDelete = async () => {
    await deleteApplication(deleteId);
    setDeleteId(null);
    load();
  };

  return (
    <section className="page">
      <div className="page-heading"><div><p className="eyebrow">Applications</p><h1>My Applications</h1></div><Link className="button" to="/applications/new">Add application</Link></div>
      <div className="filter-panel">
        <input aria-label="Search" placeholder="Search company or role" value={params.search} onChange={(e) => setParams({ ...params, search: e.target.value, page: 1 })} />
        <select aria-label="Status" value={params.status} onChange={(e) => setParams({ ...params, status: e.target.value, page: 1 })}><option value="">All statuses</option><option>Applied</option><option>Shortlisted</option><option>Interview Scheduled</option><option>Selected</option><option>Rejected</option><option>Withdrawn</option></select>
        <select aria-label="Job type" value={params.jobType} onChange={(e) => setParams({ ...params, jobType: e.target.value, page: 1 })}><option value="">All job types</option><option>Internship</option><option>Full-time</option><option>Part-time</option></select>
        <select aria-label="Work mode" value={params.workMode} onChange={(e) => setParams({ ...params, workMode: e.target.value, page: 1 })}><option value="">All work modes</option><option>Remote</option><option>Hybrid</option><option>On-site</option></select>
        <select aria-label="Sort" value={params.sort} onChange={(e) => setParams({ ...params, sort: e.target.value })}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="company">Company A-Z</option></select>
      </div>
      <ErrorMessage message={error} />
      {loading ? <LoadingSpinner /> : applications.length === 0 ? <div className="empty-state">No applications found.</div> : (
        <div className="table-wrap"><table><thead><tr><th>Company</th><th>Role</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead><tbody>
          {applications.map((item) => <tr key={item._id}><td>{item.companyName}</td><td>{item.jobRole}</td><td><StatusBadge status={item.status} /></td><td>{item.applicationDate ? new Date(item.applicationDate).toLocaleDateString() : '-'}</td><td><Link to={`/applications/${item._id}`}>View</Link>{' '}<Link to={`/applications/${item._id}/edit`}>Edit</Link>{' '}<button className="link-button" onClick={() => setDeleteId(item._id)}>Delete</button></td></tr>)}
        </tbody></table></div>
      )}
      {pagination.pages > 1 && <div className="pagination">{Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => <button key={page} className={page === pagination.page ? 'active' : ''} onClick={() => setParams({ ...params, page })}>{page}</button>)}</div>}
      <ConfirmDialog open={Boolean(deleteId)} title="Delete application?" message="This action cannot be undone." onConfirm={confirmDelete} onCancel={() => setDeleteId(null)} />
    </section>
  );
}

export function AddApplicationPage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const submit = async (values) => {
    setSubmitting(true);
    try { await createApplication(values); navigate('/applications'); }
    catch (err) { setError(err.response?.data?.message || 'Could not add application'); }
    finally { setSubmitting(false); }
  };
  return <section className="page"><div className="page-heading"><h1>Add Application</h1></div><ErrorMessage message={error} /><ApplicationForm onSubmit={submit} submitting={submitting} /></section>;
}
