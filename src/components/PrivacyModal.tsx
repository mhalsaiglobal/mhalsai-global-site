import { useEffect } from 'react';
import { X } from 'lucide-react';
import { COMPANY_INFO } from '../utils/exportLogic';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="privacy-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacyModalTitle"
      onClick={onClose}
    >
      <div className="privacy-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="privacy-modal-header">
          <h3 id="privacyModalTitle">Privacy Notice</h3>
          <button
            type="button"
            className="privacy-modal-close"
            onClick={onClose}
            aria-label="Close privacy notice"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="privacy-modal-body">
          <p>
            <strong>What we collect:</strong> When you submit our enquiry form, we receive your
            name, company name, email address, phone or WhatsApp number, product interest,
            approximate quantity, destination port, and enquiry notes.
          </p>
          <p>
            <strong>How we use it:</strong> We use these details only to respond to your export
            enquiry and communicate regarding specifications, pricing, samples, or orders. We do
            not sell or share your information for marketing.
          </p>
          <p>
            <strong>How submissions are processed:</strong> Form submissions are routed to our
            email inbox ({COMPANY_INFO.email}) through Web3Forms, which stores form entries
            temporarily under its standard retention settings.
          </p>
          <p>
            <strong>Your choices:</strong> You may ask us to correct or delete your enquiry
            details at any time by emailing{' '}
            <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
