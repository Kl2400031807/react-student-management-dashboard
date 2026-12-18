import { useState } from 'react';
import { Link } from 'react-router-dom';
import { COURSES } from '../data/studentsData';

function StudentForm({ onSubmitPreview }) {
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    phone: '',
    course: COURSES[0],
  });
  const [submittedNotice, setSubmittedNotice] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (submittedNotice) setSubmittedNotice('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (onSubmitPreview) {
      onSubmitPreview(formValues);
    }
    setSubmittedNotice(
      'Form layout verified. Full student creation and state management will be implemented in the next task.'
    );
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="student-name" className="form-label">
          Student Name <span className="form-required">*</span>
        </label>
        <input
          id="student-name"
          name="name"
          type="text"
          className="form-control"
          placeholder="e.g., Aarav Sharma"
          value={formValues.name}
          onChange={handleChange}
          required
        />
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
            className="form-control"
            placeholder="e.g., aarav@academicflow.edu"
            value={formValues.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="student-phone" className="form-label">
            Phone Number <span className="form-required">*</span>
          </label>
          <input
            id="student-phone"
            name="phone"
            type="tel"
            className="form-control"
            placeholder="e.g., +91 98480 12345"
            value={formValues.phone}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="student-course" className="form-label">
          Course <span className="form-required">*</span>
        </label>
        <select
          id="student-course"
          name="course"
          className="form-control"
          value={formValues.course}
          onChange={handleChange}
          required
        >
          {COURSES.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>
        <p className="form-helper">
          Select the primary academic program for the student.
        </p>
      </div>

      {submittedNotice && (
        <div className="form-notice" role="status">
          {submittedNotice}
        </div>
      )}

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
