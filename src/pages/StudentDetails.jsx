import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, UserX } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import { formatDate, getInitials } from '../utils/studentHelpers';

function StudentDetails({ students = [] }) {
  const { id } = useParams();
  const student = students.find((item) => item.id === id);

  if (!student) {
    return (
      <div>
        <div className="page-header">
          <div>
            <h1 className="page-title">Student Details</h1>
            <p className="page-subtitle">
              Student profile lookup for ID &ldquo;{id}&rdquo;.
            </p>
          </div>
        </div>

        <section className="card">
          <EmptyState
            icon={UserX}
            title="Student record not found"
            description={`No student exists with ID "${id}". Please verify the link or return to the students directory.`}
            action={
              <Link to="/students" className="btn btn-primary">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to Students</span>
              </Link>
            }
          />
        </section>
      </div>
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
              <span>{student.id}</span>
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
              <dd className="detail-value">{student.id}</dd>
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
              <dt className="detail-label">Status</dt>
              <dd className="detail-value">{student.status}</dd>
            </div>

            <div className="detail-item">
              <dt className="detail-label">Registration Date</dt>
              <dd className="detail-value">
                {formatDate(student.registrationDate)}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}

export default StudentDetails;
