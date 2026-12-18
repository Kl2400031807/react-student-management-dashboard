function StatCard({ title, value, helper, icon: Icon }) {
  return (
    <article className="stat-card">
      <div>
        <p className="stat-label">{title}</p>
        <p className="stat-value">{value}</p>
        {helper && <p className="stat-helper">{helper}</p>}
      </div>
      {Icon && (
        <span className="stat-icon" aria-hidden="true">
          <Icon size={20} strokeWidth={1.9} />
        </span>
      )}
    </article>
  );
}

export default StatCard;
