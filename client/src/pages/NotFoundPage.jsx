import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return <main className="not-found"><h1>404</h1><p>The page you requested could not be found.</p><Link className="button" to="/">Return home</Link></main>;
}
