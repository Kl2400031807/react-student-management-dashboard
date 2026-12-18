import { INITIAL_STUDENTS } from '../data/studentsData';

export const STORAGE_KEY = 'academicflow_students';

function isValidStudentRecord(record) {
  return (
    record !== null &&
    typeof record === 'object' &&
    typeof record.id === 'string' &&
    typeof record.name === 'string' &&
    typeof record.email === 'string' &&
    typeof record.phone === 'string' &&
    typeof record.course === 'string' &&
    typeof record.status === 'string' &&
    typeof record.registrationDate === 'string'
  );
}

/**
 * Loads student records from Local Storage, falling back to mock data
 * if no data exists or if stored data is corrupted.
 */
export function loadStudents() {
  try {
    const rawData = window.localStorage.getItem(STORAGE_KEY);
    if (rawData === null) {
      return INITIAL_STUDENTS;
    }

    const parsed = JSON.parse(rawData);
    if (
      !Array.isArray(parsed) ||
      parsed.length === 0 ||
      !parsed.every(isValidStudentRecord)
    ) {
      return INITIAL_STUDENTS;
    }

    return parsed;
  } catch {
    return INITIAL_STUDENTS;
  }
}

/**
 * Saves student records to Local Storage.
 */
export function saveStudents(students) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch {
    // Ignore storage quota or private browsing write failures
  }
}
