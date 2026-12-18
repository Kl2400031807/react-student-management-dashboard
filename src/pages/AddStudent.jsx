import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import StudentForm from '../components/StudentForm';

function AddStudent({ students = [], onAddStudent }) {
  const navigate = useNavigate();

  const handleCreateStudent = (formData) => {
    const createdStudent = onAddStudent(formData);
    navigate('/students', {
      state: {
        successMessage: `Student "${createdStudent.name}" (${createdStudent.id}) was added successfully.`,
      },
    });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Add Student</h1>
          <p className="page-subtitle">
            Enter student contact details and choose an academic course.
          </p>
        </div>

        <Link to="/students" className="btn btn-secondary">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Students</span>
        </Link>
      </div>

      <section className="card form-card">
        <div className="card-header">
          <h2 className="card-title">Student Registration Form</h2>
        </div>
        <div className="card-body">
          <StudentForm
            existingStudents={students}
            onSubmit={handleCreateStudent}
          />
        </div>
      </section>
    </div>
  );
}

export default AddStudent;
