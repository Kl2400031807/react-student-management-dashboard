import { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import StudentTable from '../components/StudentTable';
import EmptyState from '../components/EmptyState';
import { INITIAL_STUDENTS } from '../data/studentsData';

function Students() {
  const [searchTerm, setSearchTerm] = useState('');

  const normalizedQuery = searchTerm.trim().toLowerCase();
  const filteredStudents = INITIAL_STUDENTS.filter((student) => {
    if (!normalizedQuery) return true;
    return (
      student.name.toLowerCase().includes(normalizedQuery) ||
      student.email.toLowerCase().includes(normalizedQuery) ||
      student.course.toLowerCase().includes(normalizedQuery) ||
      student.studentCode.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Students</h1>
          <p className="page-subtitle">
            View student records, search by course or contact, and open detailed
            profiles.
          </p>
        </div>

        <Link to="/students/add" className="btn btn-primary">
          <UserPlus size={16} aria-hidden="true" />
          <span>Add Student</span>
        </Link>
      </div>

      <section className="card">
        <div className="table-toolbar">
          <SearchBar
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          <span className="table-count">
            Showing {filteredStudents.length} of {INITIAL_STUDENTS.length}{' '}
            students
          </span>
        </div>

        {filteredStudents.length > 0 ? (
          <StudentTable students={filteredStudents} />
        ) : (
          <EmptyState
            title="No matching students"
            description={`No student records matched "${searchTerm}". Try another name, email, or course.`}
            action={
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setSearchTerm('')}
              >
                Clear search
              </button>
            }
          />
        )}
      </section>
    </div>
  );
}

export default Students;
