import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main className="container status">
      <h1>404</h1>
      <p>page not found</p>
      <Link to="/" className="back-link">back to home</Link>
    </main>
  );
}