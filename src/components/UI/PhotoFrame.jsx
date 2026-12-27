import { Camera } from 'lucide-react';
import { asset } from '../../data/weddingData';
import { useContent } from '../../i18n/LanguageContext';
import { Mandala } from './FloralDecorations';

/**
 * A photograph, or — until the real photo is supplied — an elegant,
 * clearly-labelled placeholder (never a stock "couple" image).
 */
export default function PhotoFrame({ src, alt, label, className = '', ratio, sizes, eager = false, width, height, position }) {
  const { t } = useContent();
  return (
    <div className={`photo-frame ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      {src ? (
        <img
          src={asset(src)}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          sizes={sizes}
          width={width}
          height={height}
          style={position ? { objectPosition: position } : undefined}
          fetchPriority={eager ? 'high' : undefined}
        />
      ) : (
        <div className="photo-placeholder" role="img" aria-label={t.photoPlaceholder(alt)}>
          <div className="photo-placeholder__art">
            <Mandala className="photo-placeholder__mandala" rings="mid" />
          </div>
          <div className="photo-placeholder__label">
            <Camera size={16} strokeWidth={1.4} aria-hidden="true" />
            <span>{label ?? t.photoSoon}</span>
          </div>
        </div>
      )}
    </div>
  );
}
