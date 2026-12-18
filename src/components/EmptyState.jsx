import { Users } from 'lucide-react';

function EmptyState({
  icon: Icon = Users,
  title = 'No records found',
  description = 'There are no items matching your current view.',
  action = null,
}) {
  return (
    <div className="empty-state">
      <span className="empty-state-icon" aria-hidden="true">
        <Icon size={20} strokeWidth={1.8} />
      </span>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-description">{description}</p>
      {action}
    </div>
  );
}

export default EmptyState;
