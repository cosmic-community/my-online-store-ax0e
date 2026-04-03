interface InventoryBadgeProps {
  status: string;
}

export default function InventoryBadge({ status }: InventoryBadgeProps) {
  const normalized = status.toLowerCase();

  let colorClasses = 'bg-surface-100 text-surface-600';

  if (normalized.includes('in stock') || normalized.includes('available')) {
    colorClasses = 'bg-green-100 text-green-700';
  } else if (normalized.includes('low') || normalized.includes('limited')) {
    colorClasses = 'bg-yellow-100 text-yellow-700';
  } else if (normalized.includes('out') || normalized.includes('sold') || normalized.includes('unavailable')) {
    colorClasses = 'bg-red-100 text-red-700';
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${colorClasses}`}>
      {status}
    </span>
  );
}