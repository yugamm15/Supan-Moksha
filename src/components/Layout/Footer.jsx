import { ArrowUp, Heart, MailOpen } from 'lucide-react';
import { couple, footer, weddingDate } from '../../data/weddingData';
import { scrollToSection } from '../../animations/smoothScroll';
import Monogram from '../UI/Monogram';
import { OrnamentDivider } from '../UI/FloralDecorations';

/** SECTION 10 — Minimal footer. */
export default function Footer({ onReopen }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Monogram className="footer__monogram" size={64} />
        <p className="footer__names">
          {couple.groom.firstName} <em>&amp;</em> {couple.bride.firstName}
        </p>
        <p className="footer__date">{weddingDate.displayShort}</p>
        <OrnamentDivider width={160} />
        <p className="footer__message">{footer.message}</p>

        <div className="footer__actions">
          <button type="button" className="footer__link" onClick={onReopen}>
            <MailOpen size={15} strokeWidth={1.5} aria-hidden="true" /> Reopen invitation
          </button>
          <button type="button" className="footer__top" onClick={() => scrollToSection('top')} aria-label="Back to top">
            <ArrowUp size={18} strokeWidth={1.5} />
          </button>
        </div>

        <p className="footer__credit">
          {footer.credit} <Heart size={12} strokeWidth={1.5} aria-hidden="true" /> {new Date(weddingDate.iso).getFullYear()}
        </p>
      </div>
    </footer>
  );
}
