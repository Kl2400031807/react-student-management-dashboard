import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, UserX } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import { INITIAL_STUDENTS } from '../data/studentsData';
import { formatDate, getInitials } from '../utils/studentHelpers';

function StudentDetails() {
  const { id } = useParams();
  const student = INITIAL_STUDENTS.find((item) => item.id === id);

  if (!student) {
    return (
      <section className="card">
        <EmptyState
          icon={UserX}
          title="Student record not found"
          description={`We could not locate a student profile with ID "${id}".`}
          action={
            <Link to="/students" className="btn btn-primary">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Students</span>
            </Link>
          }
        />
      </section>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Details</h1>
          <p className="page-subtitle">
            Complete academic profile and contact information.
          </p>
        </div>

        <Link to="/students" className="btn btn-secondary">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Students</span>
        </Link>
      </div>

      <section className="details-profile-card">
        <div className="details-profile-main">
          <span className="details-avatar" aria-hidden="true">
            {getInitials(student.name)}
          </span>
          <div>
            <h2 className="details-name">{student.name}</h2>
            <div className="details-meta">
              <span>{student.studentCode}</span>
              <span aria-hidden="true">•</span>
              <span>{student.course}</span>
            </div>
          </div>
        </div>

        <StatusBadge status={student.status} />
      </section>

      <section className="card">
        <div className="card-header">
          <h2 className="card-title">Complete Student Information</h2>
        </div>

        <div className="card-body">
          <dl className="details-grid">
            <div className="detail-item">
              <dt className="detail-label">Student ID</dt>
              <dd className="detail-value">{student.studentCode}</dd>
            </div>

            <div className="detail-item">
              <dt className="detail-label">Full Name</dt>
              <dd className="detail-value">{student.name}</dd>
            </div>

            <div className="detail-item">
              <dt className="detail-label">Email Address</dt>
              <dd className="detail-value">{student.email}</dd>
            </div>

            <div className="detail-item">
              <dt className="detail-label">Phone Number</dt>
              <dd className="detail-value">{student.phone}</dd>
            </div>

            <div className="detail-item">
              <dt className="detail-label">Course</dt>
              <dd className="detail-value">{student.course}</dd>
            </div>

            <div className="detail-item">
              <dt className="detail-label">Current Semester</dt>
              <dd className="detail-value">{student.semester}</dd>
            </div>

            <div className="detail-item">
              <dt className="detail-label">Enrollment Date</dt>
              <dd className="detail-value">{formatDate(student.enrolledDate)}</dd>
            </div>

            <div className="detail-item">
              <dt className="detail-label">Faculty Advisor</dt>
              <dd className="detail-value">{student.advisor}</dd>
            </div>

            <div className="detail-item">
              <dt className="detail-label">Location</dt>
              <dd className="detail-value">{student.city}</dd>
            </div>

            <div className="detail-item">
              <dt className="detail-label">Enrollment Status</dt>
              <dd className="detail-value">{student.status}</dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}

export default StudentDetails;
