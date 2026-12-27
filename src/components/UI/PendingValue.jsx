import { Clock3 } from 'lucide-react';
import { isPending } from '../../data/weddingData';
import { useContent } from '../../i18n/LanguageContext';

/**
 * Shows a confirmed value, or a clearly-labelled "awaiting confirmation" chip.
 * This is how the site avoids ever presenting invented details as real.
 */
export default function PendingValue({ value, fallback, as: Tag = 'span', className = '' }) {
  const { t } = useContent();
  if (!isPending(value)) return <Tag className={className}>{value}</Tag>;
  return (
    <Tag className={`pending ${className}`} title={t.tbaHint}>
      <Clock3 size={13} strokeWidth={1.6} aria-hidden="true" />
      <span>{fallback ?? t.tba}</span>
    </Tag>
  );
}
