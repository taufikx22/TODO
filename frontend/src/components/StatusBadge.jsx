export default function StatusBadge({ status, animate }) {
  const labels = {
    'to-read': 'To Read',
    'reading': 'Reading',
    'finished': 'Finished',
  };

  const classNames = [
    'status-badge',
    status === 'finished' ? 'status-finished' : '',
    status === 'reading' ? 'status-reading' : '',
    animate ? 'status-badge-stamp' : '',
  ].filter(Boolean).join(' ');

  return (
    <span className={classNames}>
      {labels[status] || status}
    </span>
  );
}
