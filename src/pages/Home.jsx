import { Link } from 'react-router-dom';
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  UserPlus,
  BookOpen,
  Search,
} from 'lucide-react';

function Home() {
  return (
    <div>
      <section className="home-hero">
        <span className="home-eyebrow">
          <GraduationCap size={15} aria-hidden="true" />
          <span>Simplifying Student Management</span>
        </span>

        <h1 className="home-title">Welcome to AcademicFlow</h1>

        <p className="home-description">
          AcademicFlow is a focused student management dashboard built to keep
          enrollment records, course assignments, and student profiles organized
          in one clean workspace. Navigate effortlessly between summary metrics,
          the student directory, and registration forms.
        </p>

        <div className="home-actions">
          <Link to="/dashboard" className="btn btn-primary">
            <LayoutDashboard size={17} aria-hidden="true" />
            <span>View Dashboard</span>
          </Link>

          <Link to="/students" className="btn btn-secondary">
            <Users size={17} aria-hidden="true" />
            <span>Manage Students</span>
          </Link>

          <Link to="/students/add" className="btn btn-secondary">
            <UserPlus size={17} aria-hidden="true" />
            <span>Add Student</span>
          </Link>
        </div>
      </section>

      <section className="home-highlights" aria-label="Key capabilities">
        <article className="highlight-card">
          <span className="highlight-icon" aria-hidden="true">
            <LayoutDashboard size={18} />
          </span>
          <h2 className="highlight-title">Academic Overview</h2>
          <p className="highlight-text">
            Track total enrollment, active student counts, and course offerings
            at a glance from a calm, clutter-free dashboard.
          </p>
        </article>

        <article className="highlight-card">
          <span className="highlight-icon" aria-hidden="true">
            <Search size={18} />
          </span>
          <h2 className="highlight-title">Organized Directory</h2>
          <p className="highlight-text">
            Browse student records in a structured table with instant search and
            quick access to individual student profiles.
          </p>
        </article>

        <article className="highlight-card">
          <span className="highlight-icon" aria-hidden="true">
            <BookOpen size={18} />
          </span>
          <h2 className="highlight-title">Streamlined Onboarding</h2>
          <p className="highlight-text">
            Register new students using a clean, structured form covering
            contact details and academic course selection.
          </p>
        </article>
      </section>
    </div>
  );
}

export default Home;
