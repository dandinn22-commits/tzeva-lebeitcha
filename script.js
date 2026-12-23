// צבע ביתך - סקריפט צד לקוח: תפריט נייד + שליחת טופס יצירת קשר

// מדידת שיחות אמיתיות מהאתר: גוגל מחליף את המספר המוצג למבקרים שהגיעו ממודעה (שיחות 60 שניות ומעלה נספרות כהמרה)
if (typeof gtag === 'function') {
  gtag('config', 'AW-18467289737/sGh1CMvCxrEdEIn18eVE', { phone_conversion_number: '053-747-9378' });
}

// בדיקת טלפון ישראלי תקין: נייד (05X) / קווי (02,03,04,08,09) / 07X, גם בפורמט 972+
const isValidIsraeliPhone = (value) => {
  let digits = String(value || '').replace(/\D/g, '');
  if (digits.startsWith('972')) digits = '0' + digits.slice(3);
  return /^0(?:5\d{8}|7\d{8}|[23489]\d{7})$/.test(digits);
};

document.addEventListener('DOMContentLoaded', () => {
  // תפריט נייד
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });
    // סגירת התפריט אחרי לחיצה על קישור
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => mainNav.classList.remove('open'));
    });
  }

  // קרוסלת המלצות
  const track = document.getElementById('reviewTrack');
  const prevBtn = document.getElementById('reviewPrev');
  const nextBtn = document.getElementById('reviewNext');
  const dotsWrap = document.getElementById('reviewDots');

  if (track && dotsWrap) {
    const cards = Array.from(track.querySelectorAll('.review-card'));
    let activeIndex = 0;

    // יצירת נקודות ניווט לפי מספר הביקורות
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `ביקורת מספר ${i + 1}`);
      dot.addEventListener('click', () => cards[i].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' }));
      dotsWrap.appendChild(dot);
    });
    const dots = Array.from(dotsWrap.querySelectorAll('.dot'));

    const setActive = (index) => {
      activeIndex = index;
      dots.forEach((d, i) => d.classList.toggle('active', i === index));
    };

    // מעקב אחרי הכרטיס הנראה כרגע בגלילה, לעדכון הנקודה הפעילה
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
          setActive(cards.indexOf(entry.target));
        }
      });
    }, { root: track, threshold: [0.6] });
    cards.forEach((card) => observer.observe(card));

    // בנייד: פותחים על הביקורת השנייה כדי שיראו 3 כרטיסים (אחד במרכז ושניים בצדדים)
    if (window.matchMedia('(max-width: 699px)').matches && cards.length > 2) {
      requestAnimationFrame(() => {
        const t = track.getBoundingClientRect();
        const c = cards[1].getBoundingClientRect();
        const delta = (c.left + c.width / 2) - (t.left + t.width / 2);
        track.scrollBy({ left: delta, behavior: 'instant' });
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const target = cards[Math.max(activeIndex - 1, 0)];
        target.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const target = cards[Math.min(activeIndex + 1, cards.length - 1)];
        target.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      });
    }
  }

  // גלריית לפני ואחרי: שורה נגללת עם חצים ומונה
  const galleryTrack = document.getElementById('galleryTrack');
  if (galleryTrack) {
    const works = Array.from(galleryTrack.querySelectorAll('.gallery-item'));
    const prev = document.getElementById('galleryPrev');
    const next = document.getElementById('galleryNext');
    const count = document.getElementById('galleryCount');

    const update = () => {
      const max = galleryTrack.scrollWidth - galleryTrack.clientWidth;
      const pos = Math.abs(galleryTrack.scrollLeft); // בעברית הגלילה שלילית
      const step = Math.abs(works[1].offsetLeft - works[0].offsetLeft);
      const visible = Math.max(1, Math.round(galleryTrack.clientWidth / step));
      const first = pos >= max - 4 ? works.length - visible + 1 : Math.round(pos / step) + 1;
      const last = Math.min(first + visible - 1, works.length);
      count.textContent = visible > 1
        ? `עבודות ${first} עד ${last} מתוך ${works.length}`
        : `עבודה ${first} מתוך ${works.length}`;
      prev.disabled = pos <= 4;
      next.disabled = pos >= max - 4;
    };
    const move = (dir) => galleryTrack.scrollBy({ left: -dir * galleryTrack.clientWidth, behavior: 'smooth' });

    prev.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    galleryTrack.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // תפריט נגישות
  const accessToggle = document.getElementById('accessToggle');
  const accessPanel = document.getElementById('accessPanel');
  const accessClose = document.getElementById('accessClose');

  if (accessToggle && accessPanel) {
    const body = document.body;
    const TEXT_STATES = ['', 'access-large-text', 'access-larger-text'];
    let textStateIndex = 0;

    const openPanel = () => {
      accessPanel.hidden = false;
      accessToggle.setAttribute('aria-expanded', 'true');
    };
    const closePanel = () => {
      accessPanel.hidden = true;
      accessToggle.setAttribute('aria-expanded', 'false');
    };

    accessToggle.addEventListener('click', () => {
      accessPanel.hidden ? openPanel() : closePanel();
    });
    if (accessClose) accessClose.addEventListener('click', closePanel);

    // סגירת התפריט בלחיצה מחוץ לו
    document.addEventListener('click', (e) => {
      if (!accessPanel.hidden && !accessPanel.contains(e.target) && e.target !== accessToggle) {
        closePanel();
      }
    });

    const increaseBtn = document.getElementById('accessIncrease');
    const decreaseBtn = document.getElementById('accessDecrease');
    const contrastBtn = document.getElementById('accessContrast');
    const underlineBtn = document.getElementById('accessUnderline');
    const resetBtn = document.getElementById('accessReset');

    if (increaseBtn) {
      increaseBtn.addEventListener('click', () => {
        body.classList.remove(...TEXT_STATES.filter(Boolean));
        textStateIndex = Math.min(textStateIndex + 1, TEXT_STATES.length - 1);
        if (TEXT_STATES[textStateIndex]) body.classList.add(TEXT_STATES[textStateIndex]);
      });
    }
    if (decreaseBtn) {
      decreaseBtn.addEventListener('click', () => {
        body.classList.remove(...TEXT_STATES.filter(Boolean));
        textStateIndex = Math.max(textStateIndex - 1, 0);
        if (TEXT_STATES[textStateIndex]) body.classList.add(TEXT_STATES[textStateIndex]);
      });
    }
    if (contrastBtn) {
      contrastBtn.addEventListener('click', () => body.classList.toggle('access-high-contrast'));
    }
    if (underlineBtn) {
      underlineBtn.addEventListener('click', () => body.classList.toggle('access-underline-links'));
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        body.classList.remove(...TEXT_STATES.filter(Boolean), 'access-high-contrast', 'access-underline-links');
        textStateIndex = 0;
      });
    }
  }

  // גיבוי לידים ולחיצות לגיליון "לידים - צבע ביתך" בגוגל דרייב
  const SHEET_URL = 'https://script.google.com/macros/s/AKfycbxFOfF0YVLovwgt8sy-x6qWx4CXk-h529VCkbje24gpBGHlcTVSvWq5N4Bhsep74Bnm/exec';
  const sendToSheet = (payload) => {
    if (!SHEET_URL) return;
    try {
      const body = new URLSearchParams(payload);
      if (navigator.sendBeacon) navigator.sendBeacon(SHEET_URL, body);
      else fetch(SHEET_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body });
    } catch (err) {}
  };

  // טיפול בשליחת טפסי יצירת קשר (הטופס הראשי + טופס ההצעה המהירה)
  // עובד על כל טופס עם class="lead-form" - כל אחד עם שדות, כפתור ושורת סטטוס משלו
  document.querySelectorAll('.lead-form').forEach((form) => {
    const status = form.querySelector('.form-status');
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : '';

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const getField = (fieldName) => {
        const field = form.querySelector(`[name="${fieldName}"]`);
        return field ? field.value : '';
      };

      // טופס בעמוד שירות מסומן ב-data-service, כדי שיהיה ברור מהליד על מה פנו
      const service = form.dataset.service || '';
      const userMessage = getField('message');

      if (!isValidIsraeliPhone(getField('phone'))) {
        if (status) {
          status.textContent = 'מספר הטלפון לא תקין. נא להזין מספר מלא, לדוגמה 050-1234567';
          status.className = 'form-status error';
        }
        return;
      }

      const data = {
        name: getField('name'),
        phone: getField('phone'),
        area: getField('area'),
        message: service ? (userMessage ? `${service}: ${userMessage}` : service) : userMessage,
        _subject: service ? `ליד חדש מהאתר - ${service}` : 'ליד חדש מהאתר - צבע ביתך',
        _cc: 'dandinn22@gmail.com',
        _template: 'table',
        _captcha: 'false',
      };

      if (status) {
        status.textContent = '';
        status.className = 'form-status';
      }
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'שולח...';
      }

      // נרשם בגיליון גם אם השליחה למייל תיכשל
      sendToSheet({
        name: data.name,
        phone: data.phone,
        area: data.area,
        message: data.message,
        source: form.classList.contains('quick-form') ? 'טופס מהיר' : 'טופס יצירת קשר',
        page: location.pathname,
      });

      try {
        // הפניות מהטפסים נשלחות למייל דרך FormSubmit.co (אין צורך בשרת משלנו)
        const res = await fetch('https://formsubmit.co/ajax/tzevabaith@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(data),
        });
        const result = await res.json();

        if (res.ok && (result.success === 'true' || result.success === true)) {
          if (status) {
            status.textContent = 'הפנייה נשלחה בהצלחה! מעבירים אתכם לעמוד תודה...';
            status.className = 'form-status success';
          }
          form.reset();
          // דיווח ליד לאנליטיקס ואז מעבר לעמוד תודה (עם גיבוי אם הדיווח לא חוזר)
          let moved = false;
          const goThanks = () => { if (!moved) { moved = true; window.location.href = '/thank-you.html'; } };
          if (typeof gtag === 'function') {
            // המרות משופרות בגוגל אדס: מעבירים את הטלפון של הטופס הזה (בפורמט בינלאומי) לפני דיווח ההמרה
            let phoneDigits = (data.phone || '').replace(/\D/g, '');
            if (phoneDigits.startsWith('0')) phoneDigits = '972' + phoneDigits.slice(1); // 0501234567 → 972501234567
            const emailField = form.querySelector('input[name="email"]');
            const userData = {};
            if (phoneDigits.length >= 11) userData.phone_number = '+' + phoneDigits;
            if (emailField && emailField.value.trim()) userData.email = emailField.value.trim().toLowerCase();
            if (Object.keys(userData).length) gtag('set', 'user_data', userData);

            // המרה בגוגל אדס: שליחת טופס
            gtag('event', 'conversion', { send_to: 'AW-18467289737/e-6ECLXx4JQdEIn18eVE' });
            gtag('event', 'generate_lead', {
              form_location: form.classList.contains('quick-form') ? 'quick_form' : 'contact_form',
              area: data.area || '',
              page_path: location.pathname,
              event_callback: goThanks,
            });
          }
          setTimeout(goThanks, 1200);
          return;
        } else if (status) {
          status.textContent = (result && result.message) || 'משהו השתבש, נסו שוב.';
          status.className = 'form-status error';
        }
      } catch (err) {
        if (status) {
          status.textContent = 'שגיאת תקשורת - נסו שוב או התקשרו אלינו ישירות.';
          status.className = 'form-status error';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  });

  // מעקב לחיצות וואטסאפ וטלפון (לאנליטיקס, כדי לייבא כהמרות לגוגל אדס)
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link || location.pathname.includes('thank-you')) return;
    const href = link.getAttribute('href');
    if (href.includes('wa.me')) sendToSheet({ type: 'click', kind: 'whatsapp', page: location.pathname });
    else if (href.startsWith('tel:')) sendToSheet({ type: 'click', kind: 'call', page: location.pathname });
    if (typeof gtag !== 'function') return;
    const where = link.closest('header, .hero, .contact, .city-cta, .floating-buttons, footer, .notfound');
    const params = { link_location: where ? (where.className.split(' ')[0] || where.tagName.toLowerCase()) : 'other', page_path: location.pathname };
    if (href.includes('wa.me')) {
      gtag('event', 'whatsapp_click', params);
      // המרה בגוגל אדס: לחיצה על וואטסאפ
      gtag('event', 'conversion', { send_to: 'AW-18467289737/sLg8CK3m4JQdEIn18eVE' });
    }
    else if (href.startsWith('tel:')) gtag('event', 'phone_click', params);
  });
});
