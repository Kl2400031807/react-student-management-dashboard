const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_REGEX = /^\d{10}$/;

/**
 * Validates student registration form inputs and returns an errors map.
 */
export function validateStudentForm(values, existingStudents = []) {
  const errors = {};

  const trimmedName = (values.name || '').trim();
  const trimmedEmail = (values.email || '').trim();
  const trimmedPhone = (values.phone || '').trim();
  const trimmedCourse = (values.course || '').trim();

  if (!trimmedName) {
    errors.name = 'Student name is required.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Student name must contain at least 2 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  } else {
    const isDuplicate = existingStudents.some(
      (student) =>
        student.email.trim().toLowerCase() === trimmedEmail.toLowerCase()
    );
    if (isDuplicate) {
      errors.email = 'A student with this email address already exists.';
    }
  }

  if (!trimmedPhone) {
    errors.phone = 'Phone number is required.';
  } else if (!PHONE_DIGITS_REGEX.test(trimmedPhone)) {
    errors.phone = 'Phone number must contain exactly 10 digits.';
  }

  if (!trimmedCourse) {
    errors.course = 'Please select a course.';
  }

  return errors;
}
