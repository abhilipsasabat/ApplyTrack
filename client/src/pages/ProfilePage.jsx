import useAuth from '../hooks/useAuth';

export default function ProfilePage() {
  const { user } = useAuth();
  return (
    <section className="page">
      <div className="page-heading"><div><p className="eyebrow">Account</p><h1>Profile &amp; Settings</h1></div></div>
      <article className="detail-card"><dl><dt>Name</dt><dd>{user?.name}</dd><dt>Email</dt><dd>{user?.email}</dd><dt>Member since</dt><dd>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}</dd></dl></article>
    </section>
  );
}
