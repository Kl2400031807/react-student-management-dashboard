import { useState } from 'react';
import { Link } from 'react-router-dom';
import { COURSES } from '../data/studentsData';
import { validateStudentForm } from '../utils/validation';
import FormField from './FormField';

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

  const getInputClassName = (field) =>
    `form-control ${errors[field] ? 'form-control--error' : ''}`;

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <FormField id="student-name" label="Student Name" error={errors.name}>
        <input
          id="student-name"
          name="name"
          type="text"
          className={getInputClassName('name')}
          placeholder="e.g., Aarav Sharma"
          value={formValues.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
        />
      </FormField>

      <div className="form-grid">
        <FormField id="student-email" label="Email Address" error={errors.email}>
          <input
            id="student-email"
            name="email"
            type="email"
            className={getInputClassName('email')}
            placeholder="e.g., aarav@academicflow.edu"
            value={formValues.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
          />
        </FormField>

        <FormField id="student-phone" label="Phone Number" error={errors.phone}>
          <input
            id="student-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            className={getInputClassName('phone')}
            placeholder="10-digit mobile number"
            value={formValues.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
          />
        </FormField>
      </div>

      <FormField
        id="student-course"
        label="Course"
        error={errors.course}
        helper="Select the primary academic program for the student."
      >
        <select
          id="student-course"
          name="course"
          className={getInputClassName('course')}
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
      </FormField>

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
