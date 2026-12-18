import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function NotFound() {
  return (
    <section className="not-found-card">
      <span className="not-found-code">404 Error</span>
      <h1 className="not-found-title">Page Not Found</h1>
      <p className="not-found-text">
        The page you are looking for does not exist or may have been moved.
        Return to the AcademicFlow home page to continue.
      </p>
      <Link to="/" className="btn btn-primary">
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Back to Home</span>
      </Link>
    </section>
  );
}

export default NotFound;
