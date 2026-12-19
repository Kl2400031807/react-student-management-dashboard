import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, UserX } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import PageHeader from '../components/PageHeader';
import DetailItem from '../components/DetailItem';
import { formatDate, getInitials } from '../utils/studentHelpers';

function StudentDetails({ students = [] }) {
  const { id } = useParams();
  const student = students.find((item) => item.id === id);

  if (!student) {
    return (
      <div>
        <PageHeader
          title="Student Details"
          subtitle={`Student profile lookup for ID "${id}".`}
        />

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

  const detailFields = [
    { label: 'Student ID', value: student.id },
    { label: 'Full Name', value: student.name },
    { label: 'Email Address', value: student.email },
    { label: 'Phone Number', value: student.phone },
    { label: 'Course', value: student.course },
    { label: 'Status', value: student.status },
    { label: 'Registration Date', value: formatDate(student.registrationDate) },
  ];

  return (
    <div>
      <PageHeader
        title="Student Details"
        subtitle="Complete academic profile and contact information."
        action={
          <Link to="/students" className="btn btn-secondary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Students</span>
          </Link>
        }
      />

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
            {detailFields.map((field) => (
              <DetailItem
                key={field.label}
                label={field.label}
                value={field.value}
              />
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}

export default StudentDetails;
