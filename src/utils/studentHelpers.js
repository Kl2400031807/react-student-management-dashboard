/**
 * Returns up to two uppercase initials for a student name.
 */
export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Formats an ISO date string (YYYY-MM-DD) into a readable academic date.
 */
export function formatDate(dateString) {
  if (!dateString) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Generates the next unique student ID in the format AF-XXX.
 */
export function generateStudentId(students = []) {
  const maxNumber = students.reduce((highest, student) => {
    const match = String(student.id).match(/(\d+)$/);
    const num = match ? Number.parseInt(match[1], 10) : 0;
    return num > highest ? num : highest;
  }, 100);

  return `AF-${maxNumber + 1}`;
}

/**
 * Resolves the top bar title based on the active route path.
 */
export function getPageTitle(pathname) {
  if (pathname === '/') return 'Home';
  if (pathname === '/dashboard') return 'Dashboard';
  if (pathname === '/students') return 'Students';
  if (pathname === '/students/add') return 'Add Student';
  if (pathname.startsWith('/students/')) return 'Student Details';
  if (pathname === '/about') return 'About';
  return 'Page Not Found';
}
