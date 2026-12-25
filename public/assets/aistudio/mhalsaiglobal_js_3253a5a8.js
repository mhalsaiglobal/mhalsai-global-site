document.addEventListener('DOMContentLoaded', () => {
    const grades = {
        standard: {
            code: 'BATCH: MG-TURM-STD-019 • ORIGIN: SANGLI / SALEM / ERODE',
            heading: 'Standard Grade (2.5% Curcumin) — Parameters',
            curcumin: '2.5% Min (Bulk Foodservice & Repacking)',
            caption: 'Reliable everyday golden color and earthy aroma for commercial repacking and catering.',
            selectValue: 'Standard Grade (2.5% Curcumin)',
            waText: 'Hello Mhalsai Global, please share a UAE CIF quote for Turmeric Powder Standard Grade (2.5% curcumin).'
        },
        gcc: {
            code: 'BATCH: MG-TURM-UAE-024 • ORIGIN: SANGLI / SALEM / ERODE',
            heading: 'GCC / UAE Export Grade — Parameters',
            curcumin: '3.0% – 4.5% Min (NABL Lab Verified)',
            caption: 'Bright golden-yellow to deep orange-yellow natural free-flowing powder. Zero Sudan I–IV or Metanil Yellow dyes.',
            selectValue: 'GCC / UAE Export Grade (3.0%–4.5%)',
            waText: 'Hello Mhalsai Global, please share a UAE CIF quote and CoA for Turmeric Powder GCC Export Grade (3.0%–4.5% curcumin).'
        },
        high: {
            code: 'BATCH: MG-TURM-HC-031 • ORIGIN: SALEM / ERODE',
            heading: 'High-Curcumin Grade (4.5%+) — Parameters',
            curcumin: '4.5%+ Min (Extraction & Specialty Blends)',
            caption: 'Deep orange-yellow high-potency grade tailored for nutraceutical, oleoresin, and premium spice buyers.',
            selectValue: 'High-Curcumin Grade (4.5%+)',
            waText: 'Hello Mhalsai Global, please share a UAE CIF quote and CoA for Turmeric Powder High-Curcumin Grade (4.5%+).'
        }
    };

    const tabs = document.querySelectorAll('.grade-tab');
    const batchCode = document.getElementById('batchCode');
    const gradeHeading = document.getElementById('gradeHeading');
    const specCurcumin = document.getElementById('specCurcumin');
    const batchCaption = document.getElementById('batchCaption');
    const batchWhatsAppBtn = document.getElementById('batchWhatsAppBtn');
    const productSelect = document.getElementById('product');

    function setActiveGrade(key) {
        const data = grades[key];
        if (!data) return;

        tabs.forEach((t) => {
            const isActive = t.dataset.grade === key;
            t.classList.toggle('active', isActive);
            t.setAttribute('aria-selected', String(isActive));
        });

        batchCode.textContent = data.code;
        gradeHeading.textContent = data.heading;
        specCurcumin.textContent = data.curcumin;
        batchCaption.textContent = data.caption;
        batchWhatsAppBtn.href = `https://wa.me/918600190300?text=${encodeURIComponent(data.waText)}`;
        if (productSelect) productSelect.value = data.selectValue;
    }

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => setActiveGrade(tab.dataset.grade));
    });
    setActiveGrade('gcc');

    // Expandable Full Lab Spec Drawer
    const toggleBtn = document.getElementById('toggleSpecDrawer');
    const drawer = document.getElementById('fullSpecDrawer');
    const drawerIcon = document.getElementById('drawerIcon');
    if (toggleBtn && drawer) {
        toggleBtn.addEventListener('click', () => {
            const isHidden = drawer.hasAttribute('hidden');
            if (isHidden) {
                drawer.removeAttribute('hidden');
                toggleBtn.setAttribute('aria-expanded', 'true');
                drawerIcon.className = 'fa-solid fa-chevron-up';
            } else {
                drawer.setAttribute('hidden', '');
                toggleBtn.setAttribute('aria-expanded', 'false');
                drawerIcon.className = 'fa-solid fa-chevron-down';
            }
        });
    }

    // Mobile Nav
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => navMenu.classList.toggle('open'));
        navMenu.querySelectorAll('a').forEach((a) => {
            a.addEventListener('click', () => navMenu.classList.remove('open'));
        });
    }

    // Secondary product buttons -> pre-select in form
    document.querySelectorAll('.query-product-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const val = btn.dataset.product;
            if (productSelect && val) productSelect.value = val;
        });
    });

    // Web3Forms submission
    const inquiryForm = document.getElementById('inquiryForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const key = document.getElementById('web3formsKey').value;
            if (!key || key === 'YOUR_ACCESS_KEY_HERE') {
                formStatus.textContent = 'Add your Web3Forms access key in index.html before submitting, or use WhatsApp.';
                formStatus.className = 'form-status error';
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            formStatus.textContent = '';

            try {
                const res = await fetch(inquiryForm.action, {
                    method: 'POST',
                    body: new FormData(inquiryForm),
                    headers: { Accept: 'application/json' }
                });
                const data = await res.json();
                if (data.success) {
                    formStatus.textContent = 'Inquiry sent. Our export desk will respond within 24 hours.';
                    formStatus.className = 'form-status success';
                    inquiryForm.reset();
                } else {
                    throw new Error(data.message || 'Submission failed');
                }
            } catch (err) {
                formStatus.textContent = 'Could not send via form. Please message us on WhatsApp or email mhalsaiglobal@gmail.com.';
                formStatus.className = 'form-status error';
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Inquiry';
            }
        });
    }
});
