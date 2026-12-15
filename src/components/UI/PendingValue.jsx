import { Clock3 } from 'lucide-react';
import { isPending } from '../../data/weddingData';

/**
 * Shows a confirmed value, or a clearly-labelled "awaiting confirmation" chip.
 * This is how the site avoids ever presenting invented details as real.
 */
export default function PendingValue({ value, fallback = 'To be announced', as: Tag = 'span', className = '' }) {
  if (!isPending(value)) return <Tag className={className}>{value}</Tag>;
  return (
    <Tag className={`pending ${className}`} title="Details awaiting confirmation">
      <Clock3 size={13} strokeWidth={1.6} aria-hidden="true" />
      <span>{fallback}</span>
    </Tag>
  );
}
