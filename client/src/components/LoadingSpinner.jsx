export default function LoadingSpinner({ label = 'Loading...' }) {
  return <div className="loading" role="status">{label}</div>;
}
