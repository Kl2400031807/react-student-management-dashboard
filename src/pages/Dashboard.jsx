import { Link } from 'react-router-dom';
import {
  Users,
  UserCheck,
  BookOpen,
  ArrowRight,
  UserPlus,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import StudentTable from '../components/StudentTable';
import { INITIAL_STUDENTS, COURSES } from '../data/studentsData';

function Dashboard() {
  const totalStudents = INITIAL_STUDENTS.length;
  const activeStudents = INITIAL_STUDENTS.filter(
    (student) => student.status === 'Active'
  ).length;
  const totalCourses = COURSES.length;
  const recentStudents = INITIAL_STUDENTS.slice(-4).reverse();

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">
            Summary of student enrollment, active records, and available courses.
          </p>
        </div>

        <Link to="/students/add" className="btn btn-primary">
          <UserPlus size={16} aria-hidden="true" />
          <span>Add Student</span>
        </Link>
      </div>

      <section className="stats-grid" aria-label="Enrollment summary">
        <StatCard
          title="Total Students"
          value={totalStudents}
          helper="Enrolled across all programs"
          icon={Users}
        />
        <StatCard
          title="Active Students"
          value={activeStudents}
          helper="Currently attending semester"
          icon={UserCheck}
        />
        <StatCard
          title="Total Courses"
          value={totalCourses}
          helper="Active academic programs"
          icon={BookOpen}
        />
      </section>

      <section className="card" aria-label="Recently added students">
        <div className="card-header">
          <h2 className="card-title">Recently Added Students</h2>
          <Link to="/students" className="card-link">
            <span>View all students</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <StudentTable students={recentStudents} />
      </section>
    </div>
  );
}

export default Dashboard;
