async page => {
  const VIDEO_PATH = '.aistudio/artifacts/computer_use/mhalsai-global-demo.webm';

  // Helper: smooth scroll to a Y position over duration ms
  const smoothScrollTo = async (targetY, durationMs = 1100) => {
    await page.evaluate(async ({ y, ms }) => {
      const startY = window.scrollY;
      const dist = y - startY;
      const start = performance.now();
      const easeInOut = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      await new Promise(resolve => {
        const step = now => {
          const t = Math.min(1, (now - start) / ms);
          window.scrollTo({ top: startY + dist * easeInOut(t), behavior: 'instant' });
          if (t < 1) requestAnimationFrame(step);
          else resolve();
        };
        requestAnimationFrame(step);
      });
    }, { y: targetY, ms: durationMs });
  };

  // Helper: smooth scroll so a selector sits nicely below sticky header
  const scrollToSelector = async (selector, offset = 96, durationMs = 1100) => {
    const y = await page.evaluate(({ sel, off }) => {
      const el = document.querySelector(sel);
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      return Math.max(0, window.scrollY + rect.top - off);
    }, { sel: selector, off: offset });
    await smoothScrollTo(y, durationMs);
  };

  // Helper: escape HTML for safe overlay rendering
  const esc = str => String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  // Helper: parse multipart/form-data or URL-encoded payload from Web3Forms POST
  const parseFormPayload = req => {
    const raw = req.postData() || '';
    const ct = req.headers()['content-type'] || '';
    const fields = {};
    if (ct.includes('multipart/form-data')) {
      const m = ct.match(/boundary=([^;]+)/i);
      if (m) {
        const boundary = m[1].trim().replace(/^"|"$/g, '');
        const parts = raw.split('--' + boundary);
        for (const part of parts) {
          const nameMatch = part.match(/name="([^"]+)"/);
          if (!nameMatch) continue;
          const idx = part.indexOf('\r\n\r\n');
          if (idx === -1) continue;
          const val = part.slice(idx + 4).replace(/\r\n$/, '');
          fields[nameMatch[1]] = val;
        }
        return fields;
      }
    }
    try {
      const params = new URLSearchParams(raw);
      for (const [k, v] of params.entries()) fields[k] = v;
    } catch {}
    return fields;
  };

  // Intercept Web3Forms so NO real demo email is ever sent to mhalsaiglobal@gmail.com
  let capturedEmailFields = null;
  await page.route('https://api.web3forms.com/submit', async route => {
    capturedEmailFields = parseFormPayload(route.request());
    await new Promise(r => setTimeout(r, 700));
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        success: true,
        message: 'Demo simulation successful (no real email sent).',
      }),
    });
  });

  // Set clean 1280x800 viewport and open page BEFORE starting video so initial load is crisp
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);

  // Start recording!
  await page.screencast.start({
    path: VIDEO_PATH,
    size: { width: 1280, height: 800 },
    fps: 30,
  });

  // Smooth animated cursor with subtle maroon-gold click pulse
  await page.screencast.showActions({
    duration: 550,
    style: {
      point: 'width: 24px; height: 24px; border-radius: 50%; background: rgba(181, 138, 43, 0.35); border: 2px solid #5A1818;',
      highlight: 'outline: 2px solid rgba(181, 138, 43, 0.85); outline-offset: 2px; border-radius: 8px;',
      title: 'display: none',
    },
  });

  // Reusable bottom-left caption pill
  let currentCaption = null;
  const setCaption = async (step, text) => {
    if (currentCaption) {
      await currentCaption.dispose();
      currentCaption = null;
    }
    currentCaption = await page.screencast.showOverlay(`
      <div style="
        position: fixed; bottom: 14px; left: 50%; transform: translateX(-50%); z-index: 99999;
        display: flex; align-items: center; gap: 9px;
        background: rgba(54, 15, 15, 0.94); color: #FBF9F4;
        padding: 8px 16px; border-radius: 999px;
        border: 1px solid rgba(212, 175, 55, 0.7);
        font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif;
        font-size: 12.5px; font-weight: 500; letter-spacing: 0.01em;
        box-shadow: 0 8px 22px rgba(0,0,0,0.28);
        white-space: nowrap;
      ">
        <span style="
          display: inline-flex; align-items: center; justify-content: center;
          width: 21px; height: 21px; border-radius: 50%;
          background: #D4AF37; color: #360F0F; font-weight: 700; font-size: 11px;
          flex-shrink: 0;
        ">${esc(step)}</span>
        <span>${esc(text)}</span>
      </div>
    `);
  };

  // ── Opening Title Card ──
  const introCard = await page.screencast.showOverlay(`
    <div style="
      position: fixed; inset: 0; z-index: 99999;
      background: rgba(34, 12, 10, 0.74);
      display: flex; align-items: center; justify-content: center;
      font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif;
    ">
      <div style="
        background: #FBF9F4; color: #2E1A16;
        border: 2px solid #C6A24A; border-radius: 20px;
        padding: 40px 52px; text-align: center;
        box-shadow: 0 24px 60px rgba(0,0,0,0.35);
        max-width: 560px;
      ">
        <div style="
          font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase;
          color: #9A7421; font-weight: 700; margin-bottom: 12px;
        ">Website Walkthrough Demo</div>
        <div style="
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 46px; font-weight: 700; color: #5A1818;
          line-height: 1.05; margin-bottom: 10px;
        ">Mhalsai Global</div>
        <div style="
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic; font-size: 20px; color: #7C5C1C;
          margin-bottom: 18px;
        ">Driven by Excellence. Defined by Integrity.</div>
        <div style="font-size: 14px; color: #5D4A43; line-height: 1.55;">
          A full user walkthrough — including what happens when a buyer clicks
          <strong>Request a Quote</strong>, submits the enquiry form, or clicks
          <strong>WhatsApp Us</strong>.
        </div>
      </div>
    </div>
  `);
  await page.waitForTimeout(3200);
  await introCard.dispose();

  // ── 1. Hero Section ──
  await setCaption('1', 'Homepage hero — logo, tagline, Request a Quote & WhatsApp Us buttons');
  await page.waitForTimeout(1600);
  await page.locator('.hero-cta-row a.btn-pill-primary').hover();
  await page.waitForTimeout(900);
  await page.locator('#heroWhatsAppBtn').hover();
  await page.waitForTimeout(1200);

  // ── 2. About Us ──
  await setCaption('2', 'About Us — company story and 3 core values');
  await scrollToSelector('#about', 72, 1150);
  await page.waitForTimeout(2600);

  // ── 3. Flagship Product: Turmeric Powder + View Specifications ──
  await setCaption('3', 'Flagship Product: Turmeric Powder — photo aligned with details & action buttons');
  await scrollToSelector('#turmeric', 72, 1100);
  await page.waitForTimeout(2000);

  await setCaption('3', 'Clicking "View Specifications" opens the indicative specifications guide');
  await page.locator('#toggleSpecDrawer').click();
  await page.waitForTimeout(700);
  await scrollToSelector('#fullSpecDrawer', 130, 750);
  await page.waitForTimeout(3200);

  await setCaption('3', 'Clicking again smoothly closes the specifications drawer');
  await scrollToSelector('#turmeric', 72, 650);
  await page.locator('#toggleSpecDrawer').click();
  await page.waitForTimeout(1000);

  // ── 4. Other Products → Auto-select Enquiry ──
  await setCaption('4', 'Other Products — clicking "Send Enquiry" pre-selects that product in the form');
  await scrollToSelector('#products', 78, 1050);
  await page.waitForTimeout(2000);

  // Find Spice Blends card button and click it
  const spiceCardBtn = page.locator('article.product-card', { hasText: 'Spice Blends' }).locator('a');
  await spiceCardBtn.hover();
  await page.waitForTimeout(700);
  await spiceCardBtn.click();
  await page.waitForTimeout(1400);

  // Ensure form is cleanly framed
  await scrollToSelector('#contact', 70, 800);
  await setCaption('5', 'Notice: Product auto-selected "Spice Blends" & Direct WhatsApp message updated');
  await page.waitForTimeout(2300);

  // ── 5. Fill & Submit the Enquiry Form (Simulated — NO real email sent) ──
  await setCaption('5', 'Filling the enquiry form with sample buyer details (Demo — no real email sent)');
  await page.locator('#name').fill('');
  await page.locator('#name').pressSequentially('Arjun Mehta', { delay: 38 });
  await page.locator('#company').pressSequentially('Sample Foods Pvt. Ltd.', { delay: 30 });
  await page.locator('#email').pressSequentially('arjun.mehta@example.com', { delay: 28 });
  await page.locator('#phone').pressSequentially('+971 50 123 4567', { delay: 30 });
  await page.locator('#destination').pressSequentially('Jebel Ali', { delay: 35 });
  await page.locator('#message').pressSequentially(
    'Interested in 2 MT Spice Blends in 25 kg export bags. Please share availability and pricing.',
    { delay: 20 }
  );
  await page.waitForTimeout(900);

  // Capture the real WhatsApp link from #contactWhatsAppBtn before submitting
  const realWaHref = await page.locator('#contactWhatsAppBtn').getAttribute('href');
  const waUrlObj = new URL(realWaHref || 'https://wa.me/918600190300');
  const waPhone = waUrlObj.pathname.replace('/', '');
  const waMessageText = waUrlObj.searchParams.get('text') || '';

  // Click Send Enquiry submit button
  await setCaption('5', 'Submitting enquiry via Web3Forms (intercepted locally for this demo)');
  await page.locator('#inquiryForm button[type="submit"]').click();
  await page.waitForSelector('#formStatus.success', { timeout: 8000 });
  await page.waitForTimeout(2000);

  // Scroll slightly to make sure the green success message is clearly framed
  await page.evaluate(() => {
    const el = document.querySelector('#formStatus');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  await page.waitForTimeout(1600);

  // ── 6. Show HONEST Demo Preview of What Arrives in Email ──
  const emailData = capturedEmailFields || {};
  await setCaption('6', 'Preview: exact enquiry details that arrive in mhalsaiglobal@gmail.com');
  const emailPreview = await page.screencast.showOverlay(`
    <div style="
      position: fixed; inset: 0; z-index: 99998;
      background: rgba(24, 14, 12, 0.72);
      display: flex; align-items: center; justify-content: center;
      font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif;
    ">
      <div style="
        width: 680px; background: #FFFFFF; border-radius: 16px;
        overflow: hidden; box-shadow: 0 24px 64px rgba(0,0,0,0.38);
        border: 1px solid #E5DCCB;
      ">
        <div style="
          background: #F6F1E6; padding: 14px 22px;
          border-bottom: 1px solid #E5DCCB;
          display: flex; align-items: center; justify-content: space-between;
        ">
          <div style="display: flex; align-items: center; gap: 10px;">
            <span style="
              display: inline-block; width: 10px; height: 10px; border-radius: 50%;
              background: #D93025;
            "></span>
            <strong style="font-size: 14px; color: #3D1C19;">Email Arriving in Inbox (Preview)</strong>
          </div>
          <span style="
            font-size: 11px; font-weight: 700; color: #8A4B08;
            background: #FEF3C7; border: 1px solid #F59E0B;
            padding: 3px 10px; border-radius: 999px;
          ">DEMO PREVIEW · No real email sent</span>
        </div>
        <div style="padding: 18px 24px; border-bottom: 1px solid #EFEAE1; font-size: 13px; color: #4B3A35; line-height: 1.75;">
          <div><strong style="color:#6E5750; display:inline-block; width:82px;">To:</strong> mhalsaiglobal@gmail.com</div>
          <div><strong style="color:#6E5750; display:inline-block; width:82px;">From:</strong> ${esc(emailData.from_name || 'Mhalsai Global Website')} (via Web3Forms)</div>
          <div><strong style="color:#6E5750; display:inline-block; width:82px;">Subject:</strong> <strong>${esc(emailData.subject || 'New Export Enquiry: Mhalsai Global')}</strong></div>
        </div>
        <div style="padding: 18px 24px; font-size: 13.5px; color: #2B1D1A;">
          <table style="width: 100%; border-collapse: collapse; line-height: 1.65;">
            <tr><td style="padding:5px 0; color:#7A625B; width:160px; font-weight:600;">Name</td><td style="padding:5px 0;">${esc(emailData.name)}</td></tr>
            <tr><td style="padding:5px 0; color:#7A625B; font-weight:600;">Company</td><td style="padding:5px 0;">${esc(emailData.company)}</td></tr>
            <tr><td style="padding:5px 0; color:#7A625B; font-weight:600;">Work Email</td><td style="padding:5px 0;">${esc(emailData.email)}</td></tr>
            <tr><td style="padding:5px 0; color:#7A625B; font-weight:600;">WhatsApp / Phone</td><td style="padding:5px 0;">${esc(emailData.phone)}</td></tr>
            <tr><td style="padding:5px 0; color:#7A625B; font-weight:600;">Product</td><td style="padding:5px 0;"><strong>${esc(emailData.product_interest)}</strong></td></tr>
            <tr><td style="padding:5px 0; color:#7A625B; font-weight:600;">Destination Port</td><td style="padding:5px 0;">${esc(emailData.destination_port)}</td></tr>
            <tr><td style="padding:8px 0 2px; color:#7A625B; font-weight:600; vertical-align:top;">Message</td><td style="padding:8px 0 2px; line-height:1.5;">${esc(emailData.message)}</td></tr>
          </table>
          <div style="
            margin-top: 14px; padding-top: 12px; border-top: 1px dashed #DED3C1;
            font-size: 11.5px; color: #7E6A63;
          ">
            Note: Rendered from the live form payload intercepted in this demo. Private Gmail inbox cannot be recorded directly.
          </div>
        </div>
      </div>
    </div>
  `);
  await page.waitForTimeout(5600);
  await emailPreview.dispose();

  // ── 7. Show WhatsApp Us Action + Real Pre-Filled Message Preview ──
  await scrollToSelector('#contact', 70, 600);
  await setCaption('7', 'WhatsApp Us — opens chat with +91 86001 90300 with this exact message pre-filled');
  await page.locator('#contactWhatsAppBtn').hover();
  await page.waitForTimeout(1400);

  const waPreview = await page.screencast.showOverlay(`
    <div style="
      position: fixed; inset: 0; z-index: 99998;
      background: rgba(18, 28, 22, 0.72);
      display: flex; align-items: center; justify-content: center;
      font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif;
    ">
      <div style="
        width: 520px; border-radius: 18px; overflow: hidden;
        box-shadow: 0 24px 64px rgba(0,0,0,0.42);
        border: 1px solid rgba(255,255,255,0.2);
      ">
        <!-- WhatsApp header bar -->
        <div style="
          background: #075E54; color: #FFFFFF; padding: 14px 20px;
          display: flex; align-items: center; justify-content: space-between;
        ">
          <div>
            <div style="font-size: 15px; font-weight: 700;">Mhalsai Global</div>
            <div style="font-size: 11.5px; opacity: 0.88;">+${esc(waPhone.replace(/^(\d{2})(\d{5})(\d{5})$/, '$1 $2 $3'))} · WhatsApp Business</div>
          </div>
          <span style="
            font-size: 10.5px; font-weight: 700; color: #064E3B;
            background: #A7F3D0; padding: 3px 9px; border-radius: 999px;
          ">MESSAGE PREVIEW</span>
        </div>
        <!-- Chat wallpaper -->
        <div style="
          background: #ECE5DD; padding: 26px 22px 20px;
          display: flex; flex-direction: column; gap: 14px;
        ">
          <div style="
            align-self: center; background: #FFF8D6; color: #544A2A;
            font-size: 11px; padding: 5px 12px; border-radius: 8px;
            box-shadow: 0 1px 2px rgba(0,0,0,0.08); text-align: center;
          ">
            Actual link opened: <strong>wa.me/${esc(waPhone)}</strong>
          </div>
          <!-- Pre-filled buyer message bubble -->
          <div style="
            align-self: flex-end; max-width: 88%;
            background: #D9FDD3; color: #111B21;
            padding: 12px 15px; border-radius: 12px 2px 12px 12px;
            font-size: 14px; line-height: 1.5;
            box-shadow: 0 1px 2px rgba(0,0,0,0.12);
          ">
            ${esc(waMessageText)}
            <div style="text-align:right; font-size:10.5px; color:#5A6B62; margin-top:4px;">Ready to send ✓</div>
          </div>
          <div style="
            font-size: 11.5px; color: #4A5550; text-align: center;
            padding-top: 6px; border-top: 1px solid rgba(0,0,0,0.08);
          ">
            Buyer just taps Send — pre-filled message updates automatically for whichever product they picked.
            <br/><span style="opacity:0.8;">Private logged-in WhatsApp app cannot be recorded directly.</span>
          </div>
        </div>
      </div>
    </div>
  `);
  await page.waitForTimeout(5800);
  await waPreview.dispose();

  // ── 8. Footer & Social Links ──
  await setCaption('8', 'Footer — office address, direct contact, Facebook & Instagram links');
  const maxY = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  await smoothScrollTo(maxY, 1200);
  await page.waitForTimeout(2600);

  // ── Closing Card ──
  if (currentCaption) {
    await currentCaption.dispose();
    currentCaption = null;
  }
  const outroCard = await page.screencast.showOverlay(`
    <div style="
      position: fixed; inset: 0; z-index: 99999;
      background: rgba(34, 12, 10, 0.72);
      display: flex; align-items: center; justify-content: center;
      font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif;
    ">
      <div style="
        background: #FBF9F4; color: #2E1A16;
        border: 2px solid #C6A24A; border-radius: 20px;
        padding: 36px 48px; text-align: center;
        box-shadow: 0 24px 60px rgba(0,0,0,0.35);
      ">
        <div style="
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 38px; font-weight: 700; color: #5A1818;
          margin-bottom: 6px;
        ">Mhalsai Global</div>
        <div style="
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic; font-size: 18px; color: #7C5C1C;
          margin-bottom: 16px;
        ">Driven by Excellence. Defined by Integrity.</div>
        <div style="font-size: 13.5px; color: #4B3A35; line-height: 1.7;">
          <strong>www.mhalsaiglobal.com</strong><br/>
          +91 86001 90300 &nbsp;·&nbsp; mhalsaiglobal@gmail.com
        </div>
      </div>
    </div>
  `);
  await page.waitForTimeout(2600);
  await outroCard.dispose();

  await page.screencast.stop();
  return JSON.stringify({
    saved: VIDEO_PATH,
    capturedEmailFields,
    realWaHref,
    waMessageText,
  }, null, 2);
}
