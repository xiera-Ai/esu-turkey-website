/* ===== Phase 2: الدليل، التواصل، الإعدادات ===== */
(function () {
  const D = document, CFG = window.SITE || { contact: {} };
  const LANG = D.documentElement.lang === 'en' || D.documentElement.lang === 'tr' ? D.documentElement.lang : 'ar';

  /* --- روابط التواصل في الفوتر (من config.js). اللي لسه مالوش قيمة ما بيظهرش --- */
  const href = {
    whatsapp: v => 'https://wa.me/' + String(v).replace(/\D/g, ''),
    email: v => 'mailto:' + v,
    instagram: v => v,
    facebook: v => v
  };
  D.querySelectorAll('[data-cfg]').forEach(a => {
    const k = a.dataset.cfg, v = (CFG.contact || {})[k], u = v && href[k] ? href[k](v) : '';
    if (/^(https:|mailto:)/.test(u)) a.href = u; else a.remove();
  });

  /* --- عبود: بيتحمّل بس لو مفعّل في config.js --- */
  if ((CFG.features || {}).abboud) {
    const sc = D.createElement('script'); sc.src = 'js/abboud.js'; D.body.appendChild(sc);
  }

  /* --- موافقة الخصوصية: لازم قبل إرسال أي شكوى --- */
  const form = D.getElementById('cform'), consent = D.getElementById('consent');
  if (form && consent) {
    form.addEventListener('submit', e => {
      if (consent.checked) return;
      e.preventDefault(); e.stopImmediatePropagation();
      const fs = D.getElementById('fs');
      if (fs) fs.textContent = { ar: 'من فضلك وافق على سياسة الخصوصية أولًا.', en: 'Please accept the privacy policy first.', tr: 'Lütfen önce gizlilik politikasını onaylayın.' }[LANG];
      consent.focus();
    }, true);
  }
})();
