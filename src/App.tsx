import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ClipboardCheck,
  FileText,
  Globe2,
  Handshake,
  Mail,
  Menu,
  MessageSquare,
  PackageCheck,
  Phone,
  Scale,
  Sprout,
  X,
} from 'lucide-react';
import {
  SlicedTurmericCutout,
  TurmericLeafCloudCutout,
  TurmericRhizomeCutout,
} from './components/BotanicalOverlays';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './components/Icons';
import { InquirySection } from './components/InquirySection';
import { LabSpecDrawer } from './components/LabSpecDrawer';
import { PrivacyModal } from './components/PrivacyModal';
import {
  COMPANY_INFO,
  CORE_VALUES,
  ENQUIRY_STEPS,
  HERO_PILLS,
  HERO_TURMERIC_URL,
  LEAF_LEFT_URL,
  LEAF_RIGHT_URL,
  LOGO_ASSET_URL,
  OTHER_PRODUCTS,
  RHIZOME_SLICE_URL,
  TURMERIC_BADGES,
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
  computeParallaxTransform,
  computeScrollProgress,
} from './utils/exportLogic';

const NAV_ITEMS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#products', label: 'Products' },
  { href: '#turmeric', label: 'Turmeric Powder' },
  { href: '#contact', label: 'Contact' },
];

function ValueIcon({ num }: { num: string }) {
  if (num === '01') return <Sprout size={19} strokeWidth={1.8} aria-hidden="true" />;
  if (num === '02') return <Scale size={19} strokeWidth={1.8} aria-hidden="true" />;
  return <Handshake size={19} strokeWidth={1.8} aria-hidden="true" />;
}

function StepIcon({ num }: { num: string }) {
  if (num === '1') return <MessageSquare size={22} strokeWidth={1.8} aria-hidden="true" />;
  if (num === '2') return <FileText size={22} strokeWidth={1.8} aria-hidden="true" />;
  if (num === '3') return <ClipboardCheck size={22} strokeWidth={1.8} aria-hidden="true" />;
  return <PackageCheck size={22} strokeWidth={1.8} aria-hidden="true" />;
}

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [selectedProduct, setSelectedProduct] = useState<string>('Turmeric Powder');

  const navRef = useRef<HTMLElement | null>(null);
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  // Scroll spy for nav active underline
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) {
          setActiveSection(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-28% 0px -58% 0px' }
    );
    sections.forEach((sec) => spy.observe(sec));
    return () => spy.disconnect();
  }, []);

  // Scroll reveals (.reveal -> .is-visible, threshold 0.12, once)
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll('.reveal'));
    if (targets.length === 0) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  // rAF-throttled scroll progress hairline & parallax cutout overlays
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const parallaxEls = Array.from(
      document.querySelectorAll<HTMLElement>('[data-parallax]')
    );
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = computeScrollProgress(scrollY, maxScroll);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      if (reduced) return;

      const vh = window.innerHeight || 1;
      for (const el of parallaxEls) {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const norm = (center - vh / 2) / vh;
        const speed = Number(el.dataset.parallaxSpeed ?? '40');
        const rot = Number(el.dataset.parallaxRotate ?? '4');
        const { y, rotate } = computeParallaxTransform(norm, speed, rot);
        el.style.transform = `translate3d(0, ${y}px, 0) rotate(${rotate}deg)`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Close mobile menu on Escape / outside click
  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!navRef.current?.contains(target) && !hamburgerRef.current?.contains(target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKey);
    document.addEventListener('click', handleOutside);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('click', handleOutside);
    };
  }, [menuOpen]);

  return (
    <div className="page-shell">
      {/* Top Utility Bar (#5A1818) */}
      <div className="top-bar">
        <div className="container top-bar-content">
          <div className="top-left-label">
            <Globe2 size={13} aria-hidden="true" />
            <span>Indian Agricultural &amp; Food Exports</span>
          </div>
          <div className="top-right-info">
            <a href={`mailto:${COMPANY_INFO.email}`} className="top-item">
              <Mail size={13} aria-hidden="true" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <a href={`tel:${COMPANY_INFO.phoneHref}`} className="top-item tabular">
              <Phone size={13} aria-hidden="true" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Header (#FBF9F4) with antique-gold scroll progress hairline */}
      <header className="main-header">
        <div className="scroll-progress-track" aria-hidden="true">
          <div className="scroll-progress-bar" ref={progressBarRef} />
        </div>
        <div className="container nav-container">
          <a href="#home" className="logo-link" aria-label="Mhalsai Global home">
            <span className="logo-frame">
              <img
                src={LOGO_ASSET_URL}
                alt="Mhalsai Global circular maroon and gold lotus emblem"
                className="nav-logo"
                width={192}
                height={192}
              />
            </span>
            <span className="brand-wordmark">{COMPANY_INFO.wordmark}</span>
          </a>

          <nav
            ref={navRef}
            className={`nav-menu${menuOpen ? ' open' : ''}`}
            id="navMenu"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link${activeSection === item.href ? ' active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn btn-nav-pill"
              onClick={() => setMenuOpen(false)}
            >
              Request a Quote
            </a>
          </nav>

          <button
            ref={hamburgerRef}
            type="button"
            className="hamburger-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="navMenu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="courtyard-hero">
          <img
            src={LEAF_LEFT_URL}
            alt=""
            aria-hidden="true"
            width={195}
            height={310}
            className="hero-edge-leaf hero-leaf-left"
            data-parallax
            data-parallax-speed="-32"
            data-parallax-rotate="-4"
          />
          <img
            src={LEAF_RIGHT_URL}
            alt=""
            aria-hidden="true"
            width={227}
            height={317}
            className="hero-edge-leaf hero-leaf-right"
            data-parallax
            data-parallax-speed="34"
            data-parallax-rotate="4"
          />

          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-tagline hero-enter hero-enter-1">{COMPANY_INFO.tagline}</p>
              <h1 className="hero-enter hero-enter-2">
                Bringing Quality Indian Products to the World.
              </h1>
              <p className="hero-desc hero-enter hero-enter-3">
                Indian turmeric powder and food ingredients for importers, wholesalers and food
                processors. Send us your quantity, packaging and destination port for a quotation.
              </p>

              <div className="hero-cta-row hero-enter hero-enter-4">
                <a href="#contact" className="btn btn-pill-primary">
                  <Mail size={16} aria-hidden="true" />
                  Request a Quote
                </a>
                <a
                  href={buildWhatsAppUrl(buildProductWhatsAppMessage('Turmeric Powder'))}
                  id="heroWhatsAppBtn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <WhatsAppIcon size={16} />
                  WhatsApp Us
                </a>
              </div>

              <div className="hero-pills-grid hero-enter hero-enter-5" role="list">
                {HERO_PILLS.map((label) => (
                  <span key={label} className="hero-pill" role="listitem">
                    {label}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Turmeric bowl visual with gentle float drift */}
            <div className="hero-visual hero-enter hero-enter-3">
              <figure className="hero-figure">
                <div className="parchment-stage hero-float">
                  <img
                    src={HERO_TURMERIC_URL}
                    alt="Indian turmeric powder in a clay bowl alongside whole and dried turmeric rhizomes"
                    className="hero-turmeric-img"
                    width={900}
                    height={770}
                  />
                </div>
              </figure>
            </div>
          </div>

          <div className="torn-divider" aria-hidden="true">
            <svg viewBox="0 0 1440 42" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M0,18 L34,24 L68,15 L108,26 L152,19 L198,28 L244,16 L296,25 L348,18 L402,27 L454,14 L512,24 L568,19 L626,28 L684,17 L740,26 L798,15 L854,24 L912,18 L968,27 L1026,16 L1084,26 L1140,19 L1196,28 L1254,15 L1312,25 L1368,18 L1412,26 L1440,20 L1440,42 L0,42 Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>
        </section>

        {/* About Us Section (#about) */}
        <section id="about" className="about-section">
          <div
            className="section-cutout cutout-left-about"
            data-parallax
            data-parallax-speed="-38"
            data-parallax-rotate="-4"
          >
            <TurmericRhizomeCutout />
          </div>
          <div
            className="section-cutout cutout-right-about"
            data-parallax
            data-parallax-speed="32"
            data-parallax-rotate="4"
          >
            <TurmericLeafCloudCutout />
          </div>

          <div className="container">
            <div className="section-header reveal">
              <p className="section-tag">ABOUT US</p>
              <h2>Building Trust Through Quality and Relationships.</h2>
              <p className="about-story">
                Mhalsai Global is a merchant exporter based in Jalgaon, India. We work with
                turmeric powder, spices, banana products, and dehydrated fruits and vegetables,
                connecting these Indian products with buyers in global markets.
              </p>
            </div>

            <div className="values-grid">
              {CORE_VALUES.map((val, idx) => (
                <article
                  key={val.num}
                  className={`value-card value-card-accent reveal delay-${idx + 1}`}
                >
                  <span className="value-icon-wrap">
                    <ValueIcon num={val.num} />
                  </span>
                  <h3>{val.title}</h3>
                  <p>{val.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Flagship Product Card: Turmeric Powder (#turmeric) */}
        <section id="turmeric" className="turmeric-section">
          <div
            className="section-cutout cutout-right-turmeric"
            data-parallax
            data-parallax-speed="-36"
            data-parallax-rotate="4"
          >
            <SlicedTurmericCutout />
          </div>

          <div className="container">
            <div className="turmeric-card reveal">
              <div className="turmeric-card-grid">
                <figure className="turmeric-visual-col">
                  <div className="turmeric-photo-frame">
                    <img
                      src={RHIZOME_SLICE_URL}
                      alt="Sliced Indian turmeric rhizomes alongside fine ground turmeric powder"
                      className="turmeric-feature-img"
                      width={490}
                      height={310}
                    />
                  </div>
                </figure>

                <div className="turmeric-copy-col">
                  <p className="section-tag">FLAGSHIP PRODUCT</p>
                  <h2>Turmeric Powder</h2>
                  <p className="turmeric-desc">
                    Carefully sourced turmeric powder from India, supplied to your agreed written
                    specification. Packaging formats, lab reports and order quantities are confirmed
                    per order.
                  </p>

                  <div className="turmeric-badges" role="list" aria-label="Product highlights">
                    {TURMERIC_BADGES.map((badge) => (
                      <span key={badge} className="comp-pill" role="listitem">
                        {badge}
                      </span>
                    ))}
                  </div>

                  <div className="turmeric-actions">
                    <a
                      href="#contact"
                      className="btn btn-pill-primary"
                      onClick={() => setSelectedProduct('Turmeric Powder')}
                    >
                      <Mail size={16} aria-hidden="true" />
                      Request a Quote
                    </a>
                    <button
                      type="button"
                      className="btn btn-gold-outline"
                      id="toggleSpecDrawer"
                      aria-expanded={drawerOpen}
                      aria-controls="fullSpecDrawer"
                      onClick={() => setDrawerOpen((prev) => !prev)}
                    >
                      <span>View Specifications</span>
                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className={`drawer-chevron${drawerOpen ? ' open' : ''}`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <LabSpecDrawer isOpen={drawerOpen} />
          </div>
        </section>

        {/* Other Products (#products) */}
        <section id="products" className="products-section">
          <div
            className="section-cutout cutout-left-products"
            data-parallax
            data-parallax-speed="34"
            data-parallax-rotate="-4"
          >
            <SlicedTurmericCutout />
          </div>
          <div
            className="section-cutout cutout-right-products"
            data-parallax
            data-parallax-speed="-32"
            data-parallax-rotate="4"
          >
            <TurmericRhizomeCutout />
          </div>

          <div className="container">
            <div className="section-header reveal">
              <p className="section-tag">OTHER PRODUCTS</p>
              <h2>Additional Indian Agricultural Products</h2>
            </div>

            <div className="products-grid">
              {OTHER_PRODUCTS.map((item, idx) => (
                <article
                  key={item.index}
                  className={`product-card reveal delay-${idx + 1}`}
                >
                  <span className="prod-index tabular">{item.index}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a
                    href="#contact"
                    className="btn btn-gold-outline btn-sm btn-full"
                    onClick={() => setSelectedProduct(item.selectValue)}
                  >
                    Request a Quote
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How an Enquiry Works (Deep Maroon Process Band) */}
        <section className="enquiry-steps-section" aria-labelledby="enquiryStepsTitle">
          <div
            className="section-cutout cutout-steps-right"
            data-parallax
            data-parallax-speed="-24"
            data-parallax-rotate="4"
          >
            <TurmericRhizomeCutout />
          </div>
          <div className="container">
            <h2 id="enquiryStepsTitle" className="steps-heading reveal">
              How an enquiry works
            </h2>
            <ol className="steps-timeline">
              {ENQUIRY_STEPS.map((step, idx) => (
                <li key={step.num} className={`step-item reveal delay-${Math.min(idx + 1, 3)}`}>
                  <div className="step-badge-wrap">
                    <span className="step-circle">
                      <StepIcon num={step.num} />
                    </span>
                    <span className="step-num tabular" aria-hidden="true">
                      {step.num}
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contact & Web3Forms Inquiry */}
        <InquirySection
          selectedProduct={selectedProduct}
          onProductChange={setSelectedProduct}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </main>

      {/* Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl('Hello Mhalsai Global, I would like to enquire about your products.')}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Chat with Mhalsai Global on WhatsApp"
      >
        <WhatsAppIcon size={26} />
        <span className="tooltip-text">WhatsApp Us</span>
      </a>

      {/* Deep Maroon Footer (#5A1818) */}
      <footer className="main-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <span className="logo-frame footer-logo-frame">
              <img
                src={LOGO_ASSET_URL}
                alt="Mhalsai Global circular lotus emblem"
                className="footer-logo"
                width={192}
                height={192}
              />
            </span>
            <p className="footer-tagline">{COMPANY_INFO.tagline}</p>
            <p className="footer-desc">
              Connecting global buyers with quality agricultural and food products from India.
            </p>
          </div>
          <div className="footer-links">
            <h4>Navigation</h4>
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Contact</h4>
            <p>Office: {COMPANY_INFO.address}</p>
            <p className="footer-direct tabular">
              <a href={`tel:${COMPANY_INFO.phoneHref}`}>{COMPANY_INFO.phoneDisplay}</a>
              <span aria-hidden="true">|</span>
              <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
            </p>
            <div className="footer-social" aria-label="Social media">
              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Mhalsai Global on Facebook"
              >
                <FacebookIcon size={17} />
              </a>
              <a
                href={COMPANY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Mhalsai Global on Instagram"
              >
                <InstagramIcon size={17} />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container footer-bottom-content">
            <p>&copy; 2027 Mhalsai Global. All rights reserved.</p>
            <p className="footer-disclaimer">
              Information on this site is general. Specifications, price and availability are
              confirmed in writing.
            </p>
            <button
              type="button"
              className="footer-privacy-btn"
              onClick={() => setPrivacyOpen(true)}
            >
              Privacy notice
            </button>
          </div>
        </div>
      </footer>

      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
