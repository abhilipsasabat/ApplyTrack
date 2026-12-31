import { useForm } from 'react-hook-form';

const defaults = {
  companyName: '',
  jobRole: '',
  description: '',
  jobType: 'Full-time',
  location: '',
  workMode: 'On-site',
  applicationDate: new Date().toISOString().slice(0, 10),
  deadline: '',
  salary: '',
  status: 'Applied',
  applicationUrl: '',
  interviewDate: '',
  interviewNotes: '',
  notes: '',
};

export default function ApplicationForm({ initialValues, onSubmit, submitting }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { ...defaults, ...initialValues },
  });

  return (
    <form className="application-form" onSubmit={handleSubmit(onSubmit)}>
      <div className="form-grid">
        <label>Company name *<input {...register('companyName', { required: 'Company name is required' })} /></label>
        {errors.companyName && <span className="field-error">{errors.companyName.message}</span>}
        <label>Job role *<input {...register('jobRole', { required: 'Job role is required' })} /></label>
        {errors.jobRole && <span className="field-error">{errors.jobRole.message}</span>}
        <label>Job type<select {...register('jobType')}><option>Internship</option><option>Full-time</option><option>Part-time</option></select></label>
        <label>Work mode<select {...register('workMode')}><option>Remote</option><option>Hybrid</option><option>On-site</option></select></label>
        <label>Location<input {...register('location')} /></label>
        <label>Application date<input type="date" {...register('applicationDate')} /></label>
        <label>Application deadline<input type="date" {...register('deadline')} /></label>
        <label>Salary / stipend<input {...register('salary')} /></label>
        <label>Status<select {...register('status')}><option>Applied</option><option>Shortlisted</option><option>Interview Scheduled</option><option>Selected</option><option>Rejected</option><option>Withdrawn</option></select></label>
        <label>Application URL<input type="url" {...register('applicationUrl')} /></label>
        <label>Interview date and time<input type="datetime-local" {...register('interviewDate')} /></label>
        <label className="full-field">Job description<textarea rows="4" {...register('description')} /></label>
        <label className="full-field">Interview notes<textarea rows="3" {...register('interviewNotes')} /></label>
        <label className="full-field">Notes<textarea rows="3" {...register('notes')} /></label>
      </div>
      <button className="button" disabled={submitting}>{submitting ? 'Saving...' : 'Save application'}</button>
    </form>
  );
}
