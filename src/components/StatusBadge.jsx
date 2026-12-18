function StatusBadge({ status = 'Active' }) {
  const isActive = status.toLowerCase() === 'active';

  return (
    <span
      className={`status-badge ${
        isActive ? 'status-badge--active' : 'status-badge--inactive'
      }`}
    >
      <span className="status-dot" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export default StatusBadge;
