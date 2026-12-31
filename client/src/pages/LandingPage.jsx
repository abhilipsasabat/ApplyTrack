import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <main className="landing">
      <nav className="landing-nav">
        <strong>ApplyTrack</strong>
        <div>
          <Link className="button secondary" to="/login">Log in</Link>
          <Link className="button" to="/register">Get started</Link>
        </div>
      </nav>
      <section className="hero">
        <p className="eyebrow">Job application management</p>
        <h1>Stay organized from application to offer.</h1>
        <p>Track applications, interviews and progress in one professional dashboard.</p>
        <Link className="button primary-large" to="/register">Create free account</Link>
      </section>
    </main>
  );
}
