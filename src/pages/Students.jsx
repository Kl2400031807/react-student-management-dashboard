import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, UserPlus, X } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import StudentTable from '../components/StudentTable';
import EmptyState from '../components/EmptyState';
import { COURSES } from '../data/studentsData';

function Students({ students = [] }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [successMessage, setSuccessMessage] = useState(
    location.state?.successMessage || ''
  );

  useEffect(() => {
    if (location.state?.successMessage) {
      setSuccessMessage(location.state.successMessage);
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location.pathname, location.state, navigate]);

  const availableCourses = Array.from(
    new Set([...COURSES, ...students.map((student) => student.course)])
  );

  const normalizedQuery = searchTerm.trim().toLowerCase();
  const filteredStudents = students.filter((student) => {
    const matchesName =
      !normalizedQuery ||
      student.name.toLowerCase().includes(normalizedQuery);
    const matchesCourse =
      selectedCourse === 'All' || student.course === selectedCourse;
    const matchesStatus =
      selectedStatus === 'All' || student.status === selectedStatus;

    return matchesName && matchesCourse && matchesStatus;
  });

  const hasActiveFilters =
    Boolean(normalizedQuery) ||
    selectedCourse !== 'All' ||
    selectedStatus !== 'All';

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCourse('All');
    setSelectedStatus('All');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Students</h1>
          <p className="page-subtitle">
            Search students by name, filter by course or status, and open
            detailed profiles.
          </p>
        </div>

        <Link to="/students/add" className="btn btn-primary">
          <UserPlus size={16} aria-hidden="true" />
          <span>Add Student</span>
        </Link>
      </div>

      {successMessage && (
        <div className="alert-success" role="status">
          <div className="alert-success-content">
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>{successMessage}</span>
          </div>
          <button
            type="button"
            className="alert-close-btn"
            onClick={() => setSuccessMessage('')}
            aria-label="Dismiss notification"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <section className="card">
        <div className="table-toolbar">
          <div className="toolbar-controls">
            <SearchBar
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            <div className="toolbar-filters">
              <select
                className="filter-select"
                value={selectedCourse}
                onChange={(event) => setSelectedCourse(event.target.value)}
                aria-label="Filter by course"
              >
                <option value="All">All Courses</option>
                {availableCourses.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>

              <select
                className="filter-select"
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                aria-label="Filter by status"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleResetFilters}
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          <span className="table-count">
            Showing {filteredStudents.length} of {students.length} students
          </span>
        </div>

        {filteredStudents.length > 0 ? (
          <StudentTable students={filteredStudents} />
        ) : (
          <EmptyState
            title="No students found"
            description="No student records matched your current search or filter criteria."
            action={
              hasActiveFilters ? (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleResetFilters}
                >
                  Reset search &amp; filters
                </button>
              ) : null
            }
          />
        )}
      </section>
    </div>
  );
}

export default Students;
