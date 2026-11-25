/* ===== عبود: مساعد الاتحاد =====
   بيرد من الأسئلة الشائعة الموجودة في الصفحة (#faqlist) بس، فمش هيقول معلومة مش مكتوبة.
   كل الكلام بيتعرض بـ textContent (آمن، مفيش innerHTML لكلام المستخدم). */
(function () {
  const D = document;
  const items = [...D.querySelectorAll('#faqlist details')].map(d => ({
    el: d, q: d.querySelector('summary').textContent.trim(), a: d.querySelector('p').textContent.trim(), k: d.dataset.k || ''
  }));
  if (!items.length) return;

  const L = D.documentElement.lang === 'en' || D.documentElement.lang === 'tr' ? D.documentElement.lang : 'ar';
  const S = {
    ar: { name: 'عبود', role: 'مساعد الاتحاد', open: 'اسأل عبود', close: 'إغلاق', hi: 'أهلًا! أنا عبود، مساعد الاتحاد. اسألني أو اختر سؤالًا:', ph: 'اكتب سؤالك…', send: 'إرسال', none: 'لم أجد إجابة دقيقة لسؤالك. جرّب كلمات أخرى، أو تواصل مع الاتحاد مباشرة.', contact: 'تواصل مع الاتحاد', more: 'اقرأ في الأسئلة الشائعة', note: 'إجاباتي من الأسئلة الشائعة للاتحاد.' },
    en: { name: 'Abboud', role: 'Union assistant', open: 'Ask Abboud', close: 'Close', hi: 'Hi! I’m Abboud, the union’s assistant. Ask me, or pick a question:', ph: 'Type your question…', send: 'Send', none: 'I couldn’t find an exact answer. Try other words, or contact the union directly.', contact: 'Contact the union', more: 'Read in the FAQ', note: 'My answers come from the union’s FAQ.' },
    tr: { name: 'Abbud', role: 'Birlik asistanı', open: 'Abbud’a sor', close: 'Kapat', hi: 'Merhaba! Ben Abbud, birliğin asistanıyım. Bana sor ya da bir soru seç:', ph: 'Sorunu yaz…', send: 'Gönder', none: 'Tam bir cevap bulamadım. Başka kelimeler dene ya da birlikle doğrudan iletişime geç.', contact: 'Birlikle iletişime geç', more: 'SSS’de oku', note: 'Cevaplarım birliğin SSS bölümünden.' }
  }[L];

  const robot = `<svg viewBox="0 0 64 64" aria-hidden="true" class="ab-bot">
    <line x1="32" y1="6" x2="32" y2="14" stroke="var(--ab-metal)" stroke-width="2.5" stroke-linecap="round"/>
    <circle class="ab-ant" cx="32" cy="6" r="3.6" fill="var(--flag-red)"/>
    <rect x="12" y="14" width="40" height="30" rx="13" fill="var(--ab-shell)"/>
    <rect x="17" y="19" width="30" height="20" rx="9" fill="var(--ab-face)"/>
    <g class="ab-eyes" fill="var(--gold)"><rect x="23" y="25" width="5" height="8" rx="2.5"/><rect x="36" y="25" width="5" height="8" rx="2.5"/></g>
    <circle cx="21.5" cy="35" r="1.8" fill="var(--flag-red)" opacity=".55"/><circle cx="42.5" cy="35" r="1.8" fill="var(--flag-red)" opacity=".55"/>
    <rect x="9" y="25" width="4" height="9" rx="2" fill="var(--ab-metal)"/><rect x="51" y="25" width="4" height="9" rx="2" fill="var(--ab-metal)"/>
    <rect x="20" y="45" width="24" height="15" rx="7" fill="var(--ab-shell)"/>
    <path d="M32 48.2l1.3 2.7 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4z" fill="var(--gold)"/>
    <g class="ab-arm"><rect x="44" y="45" width="10" height="4.5" rx="2.2" fill="var(--ab-metal)" transform="rotate(-35 44 47)"/></g>
  </svg>`;

  const root = D.createElement('div');
  root.className = 'ab';
  root.innerHTML = `
    <button class="ab-fab" type="button" aria-expanded="false" aria-controls="ab-panel">${robot}<span class="ab-tip"></span></button>
    <section class="ab-panel" id="ab-panel" role="dialog" aria-modal="false" hidden>
      <header class="ab-head">${robot}<div><b class="ab-n"></b><span class="ab-r"><span class="livedot"></span></span></div><button class="ab-x" type="button">×</button></header>
      <div class="ab-log" role="log" aria-live="polite"></div>
      <div class="ab-sug"></div>
      <form class="ab-form"><input class="ab-in" autocomplete="off" maxlength="200"><button class="ab-send" type="submit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>
      <p class="ab-note"></p>
    </section>`;
  D.body.appendChild(root);

  const $ = s => root.querySelector(s);
  const fab = $('.ab-fab'), panel = $('.ab-panel'), log = $('.ab-log'), input = $('.ab-in'), sug = $('.ab-sug');
  fab.setAttribute('aria-label', S.open); $('.ab-tip').textContent = S.open;
  $('.ab-n').textContent = S.name; $('.ab-r').append(S.role);
  $('.ab-x').setAttribute('aria-label', S.close); panel.setAttribute('aria-label', S.name);
  input.placeholder = S.ph; input.setAttribute('aria-label', S.ph); $('.ab-send').setAttribute('aria-label', S.send);
  $('.ab-note').textContent = S.note;

  function say(text, who, extra) {
    const m = D.createElement('div'); m.className = 'ab-m ab-' + who;
    const p = D.createElement('p'); p.textContent = text; m.appendChild(p);
    if (extra) m.appendChild(extra);
    log.appendChild(m); log.scrollTop = log.scrollHeight;
  }
  function link(label, fn) {
    const b = D.createElement('button'); b.type = 'button'; b.className = 'ab-link'; b.textContent = label;
    b.addEventListener('click', fn); return b;
  }
  function goto(el) {
    close();
    if (el.tagName === 'DETAILS') el.open = true;
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  }
  function answer(it) {
    say(it.q, 'q');
    setTimeout(() => {
      const wrap = D.createElement('div'); wrap.className = 'ab-acts';
      wrap.appendChild(link(S.more, () => goto(it.el)));
      say(it.a, 'a', wrap);
    }, 350);
  }

  /* --- البحث في الأسئلة --- */
  const norm = s => s.toLowerCase()
    .replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/[ıİ]/g, 'i').replace(/[şŞ]/g, 's').replace(/[ğĞ]/g, 'g').replace(/[çÇ]/g, 'c').replace(/[öÖ]/g, 'o').replace(/[üÜ]/g, 'u')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ');
  const STOP = new Set(['في', 'من', 'على', 'عن', 'الى', 'الي', 'ما', 'هل', 'كيف', 'ازاي', 'انا', 'the', 'a', 'an', 'is', 'how', 'do', 'i', 'to', 'can', 'my', 'what', 'bir', 'mi', 've', 'ne', 'nasil', 'ben']);
  const toks = s => norm(s).split(/\s+/).filter(w => w.length > 1 && !STOP.has(w)).map(w => w.length > 4 && w.startsWith('ال') ? w.slice(2) : w);
  const words = s => toks(s);
  const hit = (ws, w) => ws.some(x => x.startsWith(w) || (x.length >= 3 && w.startsWith(x)));
  const idx = items.map(it => ({ it, head: words(it.q + ' ' + it.k), body: words(it.a) }));
  function find(q) {
    const t = toks(q); let best = null, top = 0;
    for (const x of idx) {
      let s = 0;
      for (const w of t) { if (hit(x.head, w)) s += 3; else if (hit(x.body, w)) s += 1; }
      if (s > top) { top = s; best = x.it; }
    }
    return top >= 3 ? best : null;
  }

  let started = false;
  function start() {
    if (started) return; started = true;
    say(S.hi, 'a');
    items.slice(0, 4).forEach(it => sug.appendChild(link(it.q, () => answer(it))));
  }
  function open() {
    start(); panel.hidden = false; fab.setAttribute('aria-expanded', 'true'); root.classList.add('is-open');
    setTimeout(() => input.focus(), 50);
  }
  function close() { panel.hidden = true; fab.setAttribute('aria-expanded', 'false'); root.classList.remove('is-open'); }
  fab.addEventListener('click', () => (panel.hidden ? open() : (close(), fab.focus())));
  $('.ab-x').addEventListener('click', () => { close(); fab.focus(); });
  D.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { close(); fab.focus(); } });

  $('.ab-form').addEventListener('submit', e => {
    e.preventDefault();
    const q = input.value.trim(); if (!q) return;
    input.value = '';
    const hit = find(q);
    say(q, 'q');
    setTimeout(() => {
      if (hit) {
        const wrap = D.createElement('div'); wrap.className = 'ab-acts';
        wrap.appendChild(link(S.more, () => goto(hit.el)));
        say(hit.a, 'a', wrap);
      } else {
        const wrap = D.createElement('div'); wrap.className = 'ab-acts';
        const c = D.getElementById('contact-us');
        if (c) wrap.appendChild(link(S.contact, () => goto(c)));
        say(S.none, 'a', wrap);
      }
    }, 350);
  });

  /* أول ما الصفحة تفتح: عبود يلوّح مرة */
  setTimeout(() => root.classList.add('is-hello'), 2500);
  setTimeout(() => root.classList.remove('is-hello'), 6000);
})();
