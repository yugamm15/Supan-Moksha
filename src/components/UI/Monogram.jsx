import { asset } from '../../data/weddingData';
import { useContent } from '../../i18n/LanguageContext';

/** The couple's supplied S & M monogram (never redrawn — always loaded from data). */
export default function Monogram({ className = '', size = 120, decorative = false, eager = false }) {
  const { monogram } = useContent();
  return (
    <img
      className={`monogram ${className}`}
      src={asset(monogram.src)}
      alt={decorative ? '' : monogram.alt}
      width={size}
      height={size}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
    />
  );
}
