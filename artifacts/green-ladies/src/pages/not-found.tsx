import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="not-found-card">
        <h1>404</h1>
        <p>The page you are looking for could not be found.</p>
        <Link href="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
