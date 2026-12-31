import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ApplicationForm from '../components/ApplicationForm';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import StatusBadge from '../components/StatusBadge';
import { getApplication, updateApplication } from '../services/applicationService';

export function ApplicationDetailsPage() {
  const { id } = useParams();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getApplication(id).then(({ data }) => setApplication(data.application)).catch((err) => setError(err.response?.data?.message || 'Could not load application')).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <section className="page"><ErrorMessage message={error} /></section>;
  if (!application) return null;

  return (
    <section className="page">
      <div className="page-heading"><div><p className="eyebrow">Application Details</p><h1>{application.companyName}</h1></div><StatusBadge status={application.status} /></div>
      <div className="detail-card">
        <dl>
          <dt>Job role</dt><dd>{application.jobRole}</dd>
          <dt>Job type</dt><dd>{application.jobType}</dd>
          <dt>Work mode</dt><dd>{application.workMode}</dd>
          <dt>Location</dt><dd>{application.location || '-'}</dd>
          <dt>Applied</dt><dd>{application.applicationDate ? new Date(application.applicationDate).toLocaleDateString() : '-'}</dd>
          <dt>Deadline</dt><dd>{application.deadline ? new Date(application.deadline).toLocaleDateString() : '-'}</dd>
          <dt>Salary</dt><dd>{application.salary || '-'}</dd>
          <dt>Interview</dt><dd>{application.interviewDate ? new Date(application.interviewDate).toLocaleString() : '-'}</dd>
        </dl>
        {application.applicationUrl && <a className="button" href={application.applicationUrl} target="_blank" rel="noreferrer">Open application</a>}
        <h3>Description</h3><p>{application.description || 'No description provided.'}</p>
        <h3>Notes</h3><p>{application.notes || 'No notes.'}</p>
      </div>
    </section>
  );
}

export function EditApplicationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getApplication(id).then(({ data }) => setApplication(data.application)).catch((err) => setError(err.response?.data?.message || 'Could not load application')).finally(() => setLoading(false));
  }, [id]);

  const submit = async (values) => {
    setSubmitting(true);
    try { await updateApplication(id, values); navigate(`/applications/${id}`); }
    catch (err) { setError(err.response?.data?.message || 'Could not update application'); }
    finally { setSubmitting(false); }
  };

  if (loading) return <LoadingSpinner />;
  return <section className="page"><div className="page-heading"><h1>Edit Application</h1></div><ErrorMessage message={error} />{application && <ApplicationForm initialValues={application} onSubmit={submit} submitting={submitting} />}</section>;
}
