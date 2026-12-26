(function () {
  'use strict';

  var WHATSAPP_NUMBER = '918600190300';
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function buildWhatsAppUrl(message) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  function buildProductMessage(productName) {
    return (
      'Hello Mhalsai Global, I would like to enquire about ' +
      productName +
      '. Please share availability and typical specifications.'
    );
  }

  function buildInquiryMessage(data) {
    var lines = ['Hello Mhalsai Global, sharing my export enquiry:'];
    if (data.name) lines.push('Name: ' + data.name);
    if (data.company) lines.push('Company: ' + data.company);
    if (data.email) lines.push('Email: ' + data.email);
    if (data.phone) lines.push('Phone: ' + data.phone);
    if (data.productInterest) lines.push('Product: ' + data.productInterest);
    if (data.quantity) lines.push('Quantity: ' + data.quantity);
    if (data.destinationPort) lines.push('Destination: ' + data.destinationPort);
    if (data.message) lines.push('Notes: ' + data.message);
    return lines.join('\n');
  }

  // Mobile navigation menu
  var hamburgerBtn = document.getElementById('hamburgerBtn');
  var navMenu = document.getElementById('navMenu');
  var iconMenu = hamburgerBtn ? hamburgerBtn.querySelector('.icon-menu') : null;
  var iconClose = hamburgerBtn ? hamburgerBtn.querySelector('.icon-close') : null;

  function setMenuOpen(open) {
    if (!navMenu || !hamburgerBtn) return;
    navMenu.classList.toggle('open', open);
    hamburgerBtn.classList.toggle('is-open', open);
    hamburgerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (iconMenu) {
      if (open) iconMenu.setAttribute('hidden', '');
      else iconMenu.removeAttribute('hidden');
    }
    if (iconClose) {
      if (open) iconClose.removeAttribute('hidden');
      else iconClose.setAttribute('hidden', '');
    }
  }

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setMenuOpen(!navMenu.classList.contains('open'));
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenuOpen(false);
    });

    document.addEventListener('click', function (e) {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !hamburgerBtn.contains(e.target)) {
        setMenuOpen(false);
      }
    });
  }

  // Scroll-spy active nav link underline
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-menu .nav-link'));
  var spySections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));

  if ('IntersectionObserver' in window && spySections.length > 0 && navLinks.length > 0) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        var visible = entries.find(function (entry) {
          return entry.isIntersecting;
        });
        if (!visible) return;
        var hash = '#' + visible.target.id;
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === hash);
        });
      },
      { rootMargin: '-28% 0px -58% 0px' }
    );
    spySections.forEach(function (sec) {
      spyObserver.observe(sec);
    });
  }

  // Scroll reveals (.reveal -> .is-visible, threshold 0.12, once)
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (revealEls.length > 0) {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    } else {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });
    }
  }

  // rAF-throttled scroll progress hairline & parallax cutout overlays
  var progressBar = document.getElementById('scrollProgressBar');
  var parallaxEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  var rafId = 0;

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function updateScrollEffects() {
    rafId = 0;
    var scrollY = window.scrollY || window.pageYOffset || 0;
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    var progress = maxScroll > 0 ? clamp(scrollY / maxScroll, 0, 1) : 0;

    if (progressBar) {
      progressBar.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
    }

    if (reducedMotion) return;

    var vh = window.innerHeight || 1;
    parallaxEls.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      var center = rect.top + rect.height / 2;
      var norm = clamp((center - vh / 2) / vh, -1, 1);
      var speed = clamp(Number(el.getAttribute('data-parallax-speed') || 40), -45, 45);
      var rot = clamp(Number(el.getAttribute('data-parallax-rotate') || 4), -5, 5);
      var y = Number((norm * speed).toFixed(2));
      var deg = Number((norm * rot).toFixed(2));
      el.style.transform = 'translate3d(0, ' + y + 'px, 0) rotate(' + deg + 'deg)';
    });
  }

  function onScroll() {
    if (!rafId) {
      rafId = window.requestAnimationFrame(updateScrollEffects);
    }
  }

  updateScrollEffects();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // Collapsible Typical Parameter Guide drawer
  var toggleDrawerBtn = document.getElementById('toggleSpecDrawer');
  var specDrawer = document.getElementById('fullSpecDrawer');
  var drawerChevron = toggleDrawerBtn ? toggleDrawerBtn.querySelector('.drawer-chevron') : null;

  if (toggleDrawerBtn && specDrawer) {
    toggleDrawerBtn.addEventListener('click', function () {
      var isOpen = specDrawer.classList.toggle('is-open');
      toggleDrawerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      specDrawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      if (drawerChevron) drawerChevron.classList.toggle('open', isOpen);
    });
  }

  // Product selector sync & dynamic WhatsApp URLs
  var productSelect = document.getElementById('product');
  var quickWaProduct = document.getElementById('quickWaProduct');
  var contactWaBtn = document.getElementById('contactWhatsAppBtn');

  function syncProduct(productName) {
    if (!productName) return;
    if (productSelect && productSelect.value !== productName) {
      productSelect.value = productName;
    }
    if (quickWaProduct) {
      quickWaProduct.textContent = productName;
    }
    if (contactWaBtn) {
      contactWaBtn.setAttribute('href', buildWhatsAppUrl(buildProductMessage(productName)));
    }
  }

  if (productSelect) {
    productSelect.addEventListener('change', function () {
      syncProduct(productSelect.value);
    });
  }

  document.querySelectorAll('[data-select-product]').forEach(function (el) {
    el.addEventListener('click', function () {
      var prod = el.getAttribute('data-select-product');
      syncProduct(prod);
    });
  });

  // Web3Forms inquiry validation & buyer-friendly WhatsApp fallback
  var form = document.getElementById('inquiryForm');
  var keyInput = document.getElementById('web3formsKey');
  var submitBtn = document.getElementById('submitBtn');
  var submitBtnLabel = document.getElementById('submitBtnLabel');
  var formStatus = document.getElementById('formStatus');

  function setFieldError(id, msg) {
    var errEl = document.getElementById('err-' + id);
    var inputEl = document.getElementById(id);
    if (errEl) {
      errEl.textContent = msg || '';
      errEl.hidden = !msg;
    }
    if (inputEl) {
      inputEl.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }
  }

  function showStatus(type, message, waUrl) {
    if (!formStatus) return;
    formStatus.className = 'form-status ' + type;
    formStatus.textContent = '';
    var p = document.createElement('p');
    p.textContent = message;
    formStatus.appendChild(p);
    if (waUrl) {
      var link = document.createElement('a');
      link.href = waUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'wa-fallback-link';
      link.textContent = 'Send Enquiry via WhatsApp';
      formStatus.appendChild(link);
    }
    formStatus.hidden = false;
  }

  if (form) {
    ['name', 'email', 'phone', 'message'].forEach(function (fieldId) {
      var el = document.getElementById(fieldId);
      if (el) {
        el.addEventListener('input', function () {
          setFieldError(fieldId, '');
        });
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var qtyEl = document.getElementById('quantity');
      var data = {
        name: (document.getElementById('name').value || '').trim(),
        company: (document.getElementById('company').value || '').trim(),
        email: (document.getElementById('email').value || '').trim(),
        phone: (document.getElementById('phone').value || '').trim(),
        productInterest: productSelect ? productSelect.value : 'Turmeric Powder',
        quantity: qtyEl ? (qtyEl.value || '').trim() : '',
        destinationPort: (document.getElementById('destination').value || '').trim(),
        message: (document.getElementById('message').value || '').trim(),
      };

      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      var hasError = false;

      if (!data.name) {
        setFieldError('name', 'Please enter your name.');
        hasError = true;
      } else {
        setFieldError('name', '');
      }

      if (!data.email || !emailRegex.test(data.email)) {
        setFieldError('email', 'Please enter a valid work email address.');
        hasError = true;
      } else {
        setFieldError('email', '');
      }

      if (data.phone.replace(/\D/g, '').length < 7) {
        setFieldError('phone', 'Please enter a valid WhatsApp or phone number.');
        hasError = true;
      } else {
        setFieldError('phone', '');
      }

      if (!data.message) {
        setFieldError('message', 'Please share your quantity, packaging, or enquiry details.');
        hasError = true;
      } else {
        setFieldError('message', '');
      }

      if (hasError) {
        showStatus('error', 'Please review the highlighted fields before submitting.');
        return;
      }

      var accessKey = keyInput ? (keyInput.value || '').trim() : '';
      var waFallback = buildWhatsAppUrl(buildInquiryMessage(data));

      if (!accessKey || accessKey === 'YOUR_ACCESS_KEY_HERE') {
        showStatus(
          'error',
          'Online email forwarding is currently unavailable. Please send these exact details to our team on WhatsApp or email mhalsaiglobal@gmail.com.',
          waFallback
        );
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (submitBtnLabel) submitBtnLabel.textContent = 'Sending...';
      if (formStatus) formStatus.hidden = true;

      var subjectInput = document.getElementById('formSubject');
      if (subjectInput) {
        var subject = 'Export Enquiry: ' + (data.productInterest || 'General');
        if (data.destinationPort) subject += ' - ' + data.destinationPort;
        subjectInput.value = subject;
      }

      var formData = new FormData(form);
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
        .then(function (res) {
          return res.json().then(function (json) {
            return { ok: res.ok, json: json };
          });
        })
        .then(function (result) {
          if (result.ok && result.json && result.json.success) {
            showStatus(
              'success',
              'Thank you. Your enquiry has been received and our team will reply promptly.'
            );
            form.reset();
            syncProduct(data.productInterest);
          } else {
            throw new Error((result.json && result.json.message) || 'Submission failed');
          }
        })
        .catch(function () {
          showStatus(
            'error',
            'Could not send via web form right now. Please send these exact details via WhatsApp or email mhalsaiglobal@gmail.com.',
            waFallback
          );
        })
        .finally(function () {
          if (submitBtn) submitBtn.disabled = false;
          if (submitBtnLabel) submitBtnLabel.textContent = 'Request a Quote';
        });
    });
  }

  // Privacy Notice modal
  var privacyModal = document.getElementById('privacyModal');
  var openPrivacyFormBtn = document.getElementById('openPrivacyFormBtn');
  var openPrivacyFooterBtn = document.getElementById('openPrivacyFooterBtn');
  var closePrivacyBtn = document.getElementById('closePrivacyBtn');

  function setPrivacyOpen(open) {
    if (!privacyModal) return;
    privacyModal.hidden = !open;
  }

  if (openPrivacyFormBtn) {
    openPrivacyFormBtn.addEventListener('click', function () {
      setPrivacyOpen(true);
    });
  }
  if (openPrivacyFooterBtn) {
    openPrivacyFooterBtn.addEventListener('click', function () {
      setPrivacyOpen(true);
    });
  }
  if (closePrivacyBtn) {
    closePrivacyBtn.addEventListener('click', function () {
      setPrivacyOpen(false);
    });
  }
  if (privacyModal) {
    privacyModal.addEventListener('click', function (e) {
      if (e.target === privacyModal) setPrivacyOpen(false);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && privacyModal && !privacyModal.hidden) {
      setPrivacyOpen(false);
    }
  });
})();
