import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';
import StatusBadge from './StatusBadge';
import EmptyState from './EmptyState';
import { getInitials } from '../utils/studentHelpers';

function StudentTable({ students = [] }) {
  if (students.length === 0) {
    return (
      <EmptyState
        title="No students available"
        description="Student records will appear here once added to AcademicFlow."
      />
    );
  }

  return (
    <div className="table-responsive">
      <table className="student-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Course</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <div className="student-cell">
                  <span className="student-avatar" aria-hidden="true">
                    {getInitials(student.name)}
                  </span>
                  <div>
                    <div className="student-name">{student.name}</div>
                    <div className="student-code">{student.studentCode}</div>
                  </div>
                </div>
              </td>
              <td className="cell-muted">{student.email}</td>
              <td className="cell-muted">{student.phone}</td>
              <td>{student.course}</td>
              <td>
                <StatusBadge status={student.status} />
              </td>
              <td>
                <Link
                  to={`/students/${student.id}`}
                  className="btn btn-secondary btn-sm"
                >
                  <Eye size={14} aria-hidden="true" />
                  <span>View Details</span>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
