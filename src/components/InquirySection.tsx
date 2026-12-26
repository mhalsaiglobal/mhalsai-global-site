import { useEffect, useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import {
  COMPANY_INFO,
  PRODUCT_OPTIONS,
  buildInquiryEmailSubject,
  buildInquiryWhatsAppText,
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
  isWeb3FormsPlaceholderKey,
  validateInquiryForm,
  type InquiryFormData,
} from '../utils/exportLogic';

const WEB3FORMS_ACCESS_KEY = '570b78e5-7f56-44e9-80bc-0f59b168202f';

interface InquirySectionProps {
  selectedProduct: string;
  onProductChange: (value: string) => void;
  onOpenPrivacy: () => void;
}

export function InquirySection({
  selectedProduct,
  onProductChange,
  onOpenPrivacy,
}: InquirySectionProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    productInterest: selectedProduct,
    quantity: '',
    destinationPort: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'success' | 'error';
    message: string;
    waFallbackUrl?: string;
  }>({ type: 'idle', message: '' });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof InquiryFormData, string>>>({});

  useEffect(() => {
    setFormData((prev) => ({ ...prev, productInterest: selectedProduct }));
  }, [selectedProduct]);

  useEffect(() => {
    const scriptId = 'web3forms-hcaptcha-script';
    if (document.getElementById(scriptId)) return;
    const script = document.createElement('script');
    script.id = scriptId;
    script.src = 'https://web3forms.com/client/script.js';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
  }, []);

  const contactWaUrl = buildWhatsAppUrl(buildProductWhatsAppMessage(selectedProduct));

  const updateField = <K extends keyof InquiryFormData>(key: K, value: InquiryFormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (key === 'productInterest') {
      onProductChange(value);
    }
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const validation = validateInquiryForm(formData);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setStatus({
        type: 'error',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    setFieldErrors({});

    if (isWeb3FormsPlaceholderKey(WEB3FORMS_ACCESS_KEY)) {
      setStatus({
        type: 'error',
        message:
          'Online email forwarding is currently unavailable. Please send these exact details to our team on WhatsApp or email mhalsaiglobal@gmail.com.',
        waFallbackUrl: buildWhatsAppUrl(buildInquiryWhatsAppText(formData)),
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const payload = new FormData();
      payload.append('access_key', WEB3FORMS_ACCESS_KEY);
      payload.append(
        'subject',
        buildInquiryEmailSubject(formData.productInterest, formData.destinationPort)
      );
      payload.append('from_name', 'Mhalsai Global Website');
      payload.append('name', formData.name);
      payload.append('company', formData.company);
      payload.append('email', formData.email);
      payload.append('phone', formData.phone);
      payload.append('product_interest', formData.productInterest);
      payload.append('quantity', formData.quantity);
      payload.append('destination_port', formData.destinationPort);
      payload.append('message', formData.message);

      const hCaptchaField = formEl.querySelector<HTMLTextAreaElement>(
        'textarea[name="h-captcha-response"]'
      );
      if (hCaptchaField?.value) {
        payload.append('h-captcha-response', hCaptchaField.value);
      }

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
        headers: { Accept: 'application/json' },
      });
      const result = (await res.json()) as { success?: boolean; message?: string };

      if (res.ok && result.success) {
        setStatus({
          type: 'success',
          message: 'Thank you. Your enquiry has been received and our team will reply promptly.',
        });
        setFormData({
          name: '',
          company: '',
          email: '',
          phone: '',
          productInterest: selectedProduct,
          quantity: '',
          destinationPort: '',
          message: '',
        });
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch {
      setStatus({
        type: 'error',
        message:
          'Could not send via web form right now. Please send these exact details via WhatsApp or email mhalsaiglobal@gmail.com.',
        waFallbackUrl: buildWhatsAppUrl(buildInquiryWhatsAppText(formData)),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-container">
        <div className="contact-info-panel reveal">
          <p className="section-tag">CONTACT</p>
          <h2>Start a Conversation With Our Team</h2>
          <p className="contact-intro">
            Share the products you are interested in, approximate quantity, packaging preferences,
            and destination port.
          </p>

          <div className="contact-details">
            <div className="detail-item">
              <h4>Office</h4>
              <p>{COMPANY_INFO.address}</p>
            </div>
            <div className="detail-item">
              <h4>Phone &amp; WhatsApp</h4>
              <p className="tabular">
                <a href={`tel:${COMPANY_INFO.phoneHref}`}>{COMPANY_INFO.phoneDisplay}</a>
              </p>
            </div>
            <div className="detail-item">
              <h4>Email</h4>
              <p>
                <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
              </p>
            </div>
            <div className="detail-item">
              <h4>Trade &amp; Orders</h4>
              <p>
                Trial and bulk quantities discussed per order. FOB / CIF and payment terms agreed
                in writing. Samples available on request (courier charges confirmed per
                destination).
              </p>
            </div>
          </div>

          <div className="quick-connect-box">
            <h4>Direct WhatsApp</h4>
            <p id="quickWaHint">
              Pre-filled enquiry for <strong>{selectedProduct}</strong>. Message us directly to
              discuss availability, packaging, and typical specifications.
            </p>
            <div className="panel-action-foot">
              <a
                href={contactWaUrl}
                id="contactWhatsAppBtn"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-full"
              >
                <WhatsAppIcon size={16} />
                <span>WhatsApp Us</span>
              </a>
              <p className="panel-micro-note">Typical reply: within 1 business day (Asia/Kolkata, UTC+5:30).</p>
            </div>
          </div>
        </div>

        <div className="contact-form-panel reveal delay-1">
          <h3>Send Enquiry</h3>
          <p className="form-sub">We reply within 1 business day (Asia/Kolkata, UTC+5:30).</p>

          <form onSubmit={handleSubmit} noValidate id="inquiryForm">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Full name"
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  aria-invalid={Boolean(fieldErrors.name)}
                />
                {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="company">Company Name</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  autoComplete="organization"
                  placeholder="Company or trading name"
                  value={formData.company}
                  onChange={(e) => updateField('company', e.target.value)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Work Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="buyer@company.com"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  aria-invalid={Boolean(fieldErrors.email)}
                />
                {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="phone">WhatsApp / Phone *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  autoComplete="tel"
                  placeholder="+00 000 000 0000"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  aria-invalid={Boolean(fieldErrors.phone)}
                />
                {fieldErrors.phone && <span className="field-error">{fieldErrors.phone}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="product">Product *</label>
                <select
                  id="product"
                  name="product_interest"
                  required
                  value={formData.productInterest}
                  onChange={(e) => updateField('productInterest', e.target.value)}
                >
                  {PRODUCT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="quantity">Approximate Quantity</label>
                <input
                  type="text"
                  id="quantity"
                  name="quantity"
                  placeholder="e.g. 500 kg trial, or 1 x 20 ft"
                  value={formData.quantity}
                  onChange={(e) => updateField('quantity', e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="destination">Destination Port / Country</label>
              <input
                type="text"
                id="destination"
                name="destination_port"
                placeholder="e.g. Jebel Ali, Singapore, Rotterdam"
                value={formData.destinationPort}
                onChange={(e) => updateField('destinationPort', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Packaging and Other Details *</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Preferred bag size, specification needed, or any questions..."
                value={formData.message}
                onChange={(e) => updateField('message', e.target.value)}
                aria-invalid={Boolean(fieldErrors.message)}
              />
              {fieldErrors.message && <span className="field-error">{fieldErrors.message}</span>}
            </div>

            <input
              type="checkbox"
              name="botcheck"
              className="sr-honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="captcha-wrap">
              <div className="h-captcha" data-captcha="true" />
            </div>

            <div className="panel-action-foot">
              <button
                type="submit"
                className="btn btn-pill-primary btn-full form-submit-btn"
                disabled={submitting}
              >
                <Mail size={16} aria-hidden="true" />
                <span>{submitting ? 'Sending...' : 'Request a Quote'}</span>
              </button>
              <p className="panel-micro-note">
                Used only to reply to your enquiry.{' '}
                <button type="button" className="inline-text-link" onClick={onOpenPrivacy}>
                  Privacy notice
                </button>
              </p>
            </div>

            {status.type !== 'idle' && (
              <div
                className={`form-status ${status.type}`}
                role="status"
                aria-live="polite"
                id="formStatus"
              >
                <p>{status.message}</p>
                {status.waFallbackUrl && (
                  <a
                    href={status.waFallbackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wa-fallback-link"
                  >
                    Send Enquiry via WhatsApp
                  </a>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
