import { useState } from 'react';
import { Link } from 'react-router-dom';
import { COURSES } from '../data/studentsData';
import { validateStudentForm } from '../utils/validation';

const INITIAL_FORM_VALUES = {
  name: '',
  email: '',
  phone: '',
  course: '',
};

function StudentForm({ existingStudents = [], onSubmit }) {
  const [formValues, setFormValues] = useState(INITIAL_FORM_VALUES);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateStudentForm(formValues, existingStudents);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit(formValues);
  };

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="student-name" className="form-label">
          Student Name <span className="form-required">*</span>
        </label>
        <input
          id="student-name"
          name="name"
          type="text"
          className={`form-control ${errors.name ? 'form-control--error' : ''}`}
          placeholder="e.g., Aarav Sharma"
          value={formValues.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name && (
          <p className="form-error" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="student-email" className="form-label">
            Email Address <span className="form-required">*</span>
          </label>
          <input
            id="student-email"
            name="email"
            type="email"
            className={`form-control ${
              errors.email ? 'form-control--error' : ''
            }`}
            placeholder="e.g., aarav@academicflow.edu"
            value={formValues.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="form-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="student-phone" className="form-label">
            Phone Number <span className="form-required">*</span>
          </label>
          <input
            id="student-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            className={`form-control ${
              errors.phone ? 'form-control--error' : ''
            }`}
            placeholder="10-digit mobile number"
            value={formValues.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && (
            <p className="form-error" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="student-course" className="form-label">
          Course <span className="form-required">*</span>
        </label>
        <select
          id="student-course"
          name="course"
          className={`form-control ${
            errors.course ? 'form-control--error' : ''
          }`}
          value={formValues.course}
          onChange={handleChange}
          aria-invalid={Boolean(errors.course)}
        >
          <option value="">-- Select a course --</option>
          {COURSES.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>
        {errors.course ? (
          <p className="form-error" role="alert">
            {errors.course}
          </p>
        ) : (
          <p className="form-helper">
            Select the primary academic program for the student.
          </p>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
        <Link to="/students" className="btn btn-secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}

export default StudentForm;
