/* Codevia site: dynamic content + moderated comments (Supabase) */
(function () {
  var SB_URL = 'https://gklqulnkijiqgixfwwzx.supabase.co';
  var SB_KEY = 'sb_publishable_QQs2HT-_ileSEVzCCJ9WIg_8hbNBq6X';
  var HEAD = { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY };

  /* ---------- 1. editable content ---------- */
  var SITE = [
    ["logo_text", "اسم الموقع في اللوجو", ".cv-logo", "logo", "الهيدر"],
    ["nav_cta", "زرار (احجز) فوق", ".cv-top .cv-pill", "text", "الهيدر"],
    ["hero_kicker", "السطر الصغير فوق العنوان", ".cv-kicker", "text", "الهيدر"],
    ["hero_title", "العنوان الرئيسي", ".cv-hero-copy h1.cv-display", "html", "الهيدر"],
    ["hero_lead", "السطر تحت العنوان", ".cv-lead", "text", "الهيدر"],
    ["hero_cta1", "زرار احجز مقعدك", ".cv-cta-row .cv-btn.primary", "text", "الهيدر"],
    ["hero_cta2", "زرار الكورسات", ".cv-cta-row .cv-btn.ghost", "text", "الهيدر"],
    ["term_cmd", "سطر التيرمنال", ".cv-typed .cmd", "cmd", "الهيدر"],
    ["courses_tag", "تاج قسم الكورسات", "#courses .cv-tag", "text", "الكورسات"],
    ["courses_heading", "عنوان قسم الكورسات", "#courses h2.cv-display", "text", "الكورسات"],
    ["c1_name", "اسم كورس 1", "#courses .cv-card:nth-child(1) .cv-name", "text", "الكورسات"],
    ["c1_ar", "الاسم العربي كورس 1", "#courses .cv-card:nth-child(1) .cv-ar", "text", "الكورسات"],
    ["c1_body", "وصف كورس 1", "#courses .cv-card:nth-child(1) .cv-body", "text", "الكورسات"],
    ["c1_dur", "مدة كورس 1", "#courses .cv-card:nth-child(1) .cv-dur bdi", "text", "الكورسات"],
    ["c1_price", "سعر كورس 1", "#courses .cv-card:nth-child(1) .cv-price strong", "text", "الكورسات"],
    ["c1_btn", "زرار كورس 1", "#courses .cv-card:nth-child(1) .cv-btn", "text", "الكورسات"],
    ["c2_name", "اسم كورس 2", "#courses .cv-card:nth-child(2) .cv-name", "text", "الكورسات"],
    ["c2_ar", "الاسم العربي كورس 2", "#courses .cv-card:nth-child(2) .cv-ar", "text", "الكورسات"],
    ["c2_body", "وصف كورس 2", "#courses .cv-card:nth-child(2) .cv-body", "text", "الكورسات"],
    ["c2_dur", "مدة كورس 2", "#courses .cv-card:nth-child(2) .cv-dur bdi", "text", "الكورسات"],
    ["c2_price", "سعر كورس 2", "#courses .cv-card:nth-child(2) .cv-price strong", "text", "الكورسات"],
    ["c2_btn", "زرار كورس 2", "#courses .cv-card:nth-child(2) .cv-btn", "text", "الكورسات"],
    ["c3_name", "اسم كورس 3", "#courses .cv-card:nth-child(3) .cv-name", "text", "الكورسات"],
    ["c3_ar", "الاسم العربي كورس 3", "#courses .cv-card:nth-child(3) .cv-ar", "text", "الكورسات"],
    ["c3_body", "وصف كورس 3", "#courses .cv-card:nth-child(3) .cv-body", "text", "الكورسات"],
    ["c3_dur", "مدة كورس 3", "#courses .cv-card:nth-child(3) .cv-dur bdi", "text", "الكورسات"],
    ["c3_price", "سعر كورس 3", "#courses .cv-card:nth-child(3) .cv-price strong", "text", "الكورسات"],
    ["c3_btn", "زرار كورس 3", "#courses .cv-card:nth-child(3) .cv-btn", "text", "الكورسات"],
    ["c4_name", "اسم كورس 4", "#courses .cv-card:nth-child(4) .cv-name", "text", "الكورسات"],
    ["c4_ar", "الاسم العربي كورس 4", "#courses .cv-card:nth-child(4) .cv-ar", "text", "الكورسات"],
    ["c4_body", "وصف كورس 4", "#courses .cv-card:nth-child(4) .cv-body", "text", "الكورسات"],
    ["c4_dur", "مدة كورس 4", "#courses .cv-card:nth-child(4) .cv-dur bdi", "text", "الكورسات"],
    ["c4_price", "سعر كورس 4", "#courses .cv-card:nth-child(4) .cv-price strong", "text", "الكورسات"],
    ["c4_btn1", "زرار كورس 4 (Front)", "#courses .cv-card:nth-child(4) .cv-two .cv-btn:nth-child(1)", "text", "الكورسات"],
    ["c4_btn2", "زرار كورس 4 (Back)", "#courses .cv-card:nth-child(4) .cv-two .cv-btn:nth-child(2)", "text", "الكورسات"],
    ["paylink_text", "لينك الدفع تحت الكورسات", ".cv-paylink a", "text", "الكورسات"],
    ["reviews_tag", "تاج قسم المراجعات", ".cv-rev .cv-tag", "text", "المراجعات"],
    ["reviews_heading", "عنوان المراجعات", ".cv-rev h2.cv-display", "text", "المراجعات"],
    ["reviews_sub", "وصف المراجعات", ".cv-rev .cv-sub", "html", "المراجعات"],
    ["reviews_price", "سعر المادة", ".cv-rev-price strong", "text", "المراجعات"],
    ["why_tag", "تاج قسم المميزات", "closest:.cv-why|.cv-tag", "text", "المميزات"],
    ["why_title", "عنوان قسم المميزات", "closest:.cv-why|h2.cv-display", "text", "المميزات"],
    ["why_n1", "رقم 1", ".cv-why div:nth-child(1) .n", "text", "المميزات"],
    ["why_l1", "وصف 1", ".cv-why div:nth-child(1) p", "text", "المميزات"],
    ["why_n2", "رقم 2", ".cv-why div:nth-child(2) .n", "text", "المميزات"],
    ["why_l2", "وصف 2", ".cv-why div:nth-child(2) p", "text", "المميزات"],
    ["why_n3", "رقم 3", ".cv-why div:nth-child(3) .n", "text", "المميزات"],
    ["why_l3", "وصف 3", ".cv-why div:nth-child(3) p", "text", "المميزات"],
    ["why_n4", "رقم 4", ".cv-why div:nth-child(4) .n", "text", "المميزات"],
    ["why_l4", "وصف 4", ".cv-why div:nth-child(4) p", "text", "المميزات"],
    ["teacher_tag", "تاج كارت المدرب", "within:.cv-teacher|.cv-tag", "text", "المدرب"],
    ["teacher_first", "السطر الإنجليزي فوق الاسم", "within:.cv-teacher|.cv-first", "text", "المدرب"],
    ["teacher_name1", "الاسم الأول (AHMED)", "within:.cv-teacher|.cv-name3 span:first-child", "text", "المدرب"],
    ["teacher_name2", "الاسم الأخير (NASR)", "within:.cv-teacher|.cv-name3 span.o", "text", "المدرب"],
    ["teacher_bio", "نبذة المدرب", "within:.cv-teacher|.cv-who p:last-child", "text", "المدرب"],
    ["teacher_caption", "الكابشن على الصورة", "within:.cv-teacher|.cv-pic .cap", "text", "المدرب"],
    ["teacher_photo", "صورة المدرب (لينك صورة)", "within:.cv-teacher|.cv-photo", "src", "المدرب"],
    ["book_tag", "تاج قسم الحجز", "within:#book|.cv-tag", "text", "الحجز"],
    ["book_title", "عنوان قسم الحجز", "within:#book|h2.cv-display", "text", "الحجز"],
    ["booking_sub", "وصف قسم الحجز", "within:#book|.cv-sub", "html", "الحجز"],
    ["book_l_name", "عنوان خانة الاسم", "within:#book|label[for=cv-name]", "text", "الحجز"],
    ["book_ph_name", "نص خانة الاسم", "within:#book|#cv-name", "ph", "الحجز"],
    ["book_l_phone", "عنوان خانة الموبايل", "within:#book|label[for=cv-phone]", "text", "الحجز"],
    ["book_ph_phone", "نص خانة الموبايل", "within:#book|#cv-phone", "ph", "الحجز"],
    ["book_l_course", "عنوان خانة الكورس", "within:#book|label[for=cv-course]", "text", "الحجز"],
    ["book_l_note", "عنوان خانة الملاحظة", "within:#book|label[for=cv-note]", "text", "الحجز"],
    ["book_ph_note", "نص خانة الملاحظة", "within:#book|#cv-note", "ph", "الحجز"],
    ["book_btn", "زرار إرسال الحجز", "within:#book|a.cv-btn.primary", "text", "الحجز"],
    ["book_note", "السطر تحت رسالة الحجز", "within:#book|.cv-note", "text", "الحجز"],
    ["pay_tag", "تاج قسم الدفع", "within:#pay|.cv-tag", "text", "الدفع"],
    ["pay_title", "عنوان قسم الدفع", "within:#pay|h2.cv-display", "text", "الدفع"],
    ["pay_sub", "وصف قسم الدفع", "within:#pay|.cv-sub", "html", "الدفع"],
    ["pay_label", "سطر instapay", "within:#pay|.cv-msg-l", "text", "الدفع"],
    ["pay_number", "رقم انستاباي", "within:#pay|.cv-paynum", "text", "الدفع"],
    ["pay_name", "اسم صاحب الحساب", "within:#pay|.cv-payname", "text", "الدفع"],
    ["pay_btn1", "زرار نسخ الرقم", "within:#pay|.cv-payact .cv-btn.ghost", "text", "الدفع"],
    ["pay_btn2", "زرار ابعت السكرين شوت", "within:#pay|.cv-payact a.cv-btn.primary", "text", "الدفع"],
    ["pay_step1", "خطوة 1", "within:#pay|.cv-steps li:nth-child(1) span", "text", "الدفع"],
    ["pay_step2", "خطوة 2", "within:#pay|.cv-steps li:nth-child(2) span", "text", "الدفع"],
    ["pay_step3", "خطوة 3", "within:#pay|.cv-steps li:nth-child(3) span", "text", "الدفع"],
    ["about_tag", "تاج قسم عن الأكاديمية", "within:#about|.cv-tag", "text", "عن الأكاديمية"],
    ["about_title", "عنوان قسم عن الأكاديمية", "within:#about|h2.cv-display", "text", "عن الأكاديمية"],
    ["about_text", "نص عن الأكاديمية", "within:#about|.cv-body", "html", "عن الأكاديمية"],
    ["foot_text", "نص الفوتر", ".cv-foot .cv-wrap", "cmd", "الفوتر"],
    ["contact_wa", "رقم الواتساب (بصيغة 2010...)", "", "wa", "الفوتر"]
  ];


  function clean(html) {
    var box = document.createElement('div');
    box.innerHTML = html;
    var bad = box.querySelectorAll('script,style,iframe,object,embed,link,meta,form');
    for (var i = 0; i < bad.length; i++) bad[i].parentNode.removeChild(bad[i]);
    var all = box.querySelectorAll('*');
    for (var j = 0; j < all.length; j++) {
      var attrs = all[j].attributes;
      for (var k = attrs.length - 1; k >= 0; k--) {
        var n = attrs[k].name.toLowerCase();
        if (n.indexOf('on') === 0 || n === 'href' || n === 'src') all[j].removeAttribute(attrs[k].name);
      }
    }
    return box.innerHTML;
  }

  function pick(sel){
    if(sel.indexOf('within:')===0){
      var p=sel.slice(7).split('|'); var base=document.querySelector(p[0]);
      return base?base.querySelector(p[1]):null;
    }
    if(sel.indexOf('closest:')===0){
      var q=sel.slice(8).split('|'); var b=document.querySelector(q[0]);
      if(!b) return null;
      var sec=b.closest('.cv-sec')||b.closest('.cv-teacher');
      return sec?sec.querySelector(q[1]):null;
    }
    return document.querySelector(sel);
  }

  function applyField(f, v) {
    if (v === undefined || v === null || v === '') return;
    if (f[3] === 'wa') return;
    var el = pick(f[2]);
    if (!el) return;
    var act = f[3] || 'text';
    if (act === 'html') { el.innerHTML = clean(v); return; }
    if (act === 'src') { el.setAttribute('src', v); return; }
    if (act === 'ph') { el.setAttribute('placeholder', v); return; }
    if (act === 'logo') {
      el.textContent = v;
      var c1 = document.createElement('span'); c1.className = 'cv-caret sm'; el.appendChild(c1);
      return;
    }
    if (act === 'cmd') {
      el.textContent = v;
      var c2 = document.createElement('span'); c2.className = 'cv-caret'; el.appendChild(c2);
      return;
    }
    el.textContent = v;
  }

  var CONTENT = {};
  var PRICE_KEY = { python: 'c1_price', cpp: 'c2_price', java: 'c3_price', 'web-front': 'c4_price', 'web-back': 'c4_price' };

  function priceFor(courseValue) {
    if (!courseValue) return '';
    if (courseValue.indexOf('rev-') === 0) return CONTENT['reviews_price'] || '';
    var k = PRICE_KEY[courseValue];
    return k ? (CONTENT[k] || '') : '';
  }

  function syncStructuredData() {
    try {
      var tag = document.querySelector('script[type="application/ld+json"]');
      if (!tag) return;
      var data = JSON.parse(tag.textContent);
      var map = { 'كورس Python': 'c1_price', 'كورس C++': 'c2_price', 'كورس Java': 'c3_price', 'كورس Web Development': 'c4_price' };
      var graph = data['@graph'] || [];
      graph.forEach(function (node) {
        var items = node.hasOfferCatalog && node.hasOfferCatalog.itemListElement;
        if (!items) return;
        items.forEach(function (offer) {
          var name = offer.itemOffered && offer.itemOffered.name;
          var key = map[name];
          var v = key ? CONTENT[key] : null;
          if (v && !isNaN(parseInt(v, 10))) offer.price = parseInt(v, 10);
        });
      });
      tag.textContent = JSON.stringify(data);
    } catch (e) {}
  }

  function applyContent() {
    fetch(SB_URL + '/rest/v1/site_content?select=key,value', { headers: HEAD })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) {
        if (!rows || !rows.length) return;
        var byKey = {};
        rows.forEach(function (r) { byKey[r.key] = r.value; });
        CONTENT = byKey;
        SITE.forEach(function (f) { applyField(f, byKey[f[0]]); });
        syncStructuredData();
        var wa = byKey['contact_wa'];
        if (wa) {
          var digits = String(wa).replace(/[^0-9]/g, '');
          if (digits) document.querySelectorAll('a[href*="wa.me/"]').forEach(function (a) {
            a.setAttribute('href', a.getAttribute('href').replace(/wa\.me\/\d+/, 'wa.me/' + digits));
          });
        }
      })
      .catch(function () {});
  }

  /* ---------- 2. comments section ---------- */
  var SECTION_HTML =
    '<div class="cv-wrap">' +
      '<div class="cv-sec-head"><span class="cv-tag cv-mono">[05b] ./comments</span>' +
        '<h2 class="cv-display">سيب رأيك</h2>' +
        '<p class="cv-sub">اكتب رأيك في Codevia. الكومنت بيظهر على الموقع بعد ما البشمهندس يراجعه.</p>' +
      '</div>' +
      '<div class="cv-book">' +
        '<form id="cv-cmt-form" class="cv-form" novalidate>' +
          '<div class="cv-field"><label for="cv-cmt-name">الاسم <small>(اختياري)</small></label>' +
            '<input id="cv-cmt-name" maxlength="60" autocomplete="name" placeholder="اسمك" class="cv-in"/></div>' +
          '<div class="cv-field"><label for="cv-cmt-body">رأيك</label>' +
            '<textarea id="cv-cmt-body" maxlength="1000" required placeholder="اكتب رأيك هنا..." class="cv-in"></textarea></div>' +
          '<input id="cv-cmt-web" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0"/>' +
          '<button type="submit" id="cv-cmt-send" class="cv-btn primary">ابعت رأيك</button>' +
          '<p id="cv-cmt-msg" class="cv-note" role="status"></p>' +
        '</form>' +
        '<div><span class="cv-msg-l cv-mono">comments.log</span>' +
          '<div id="cv-cmt-list" class="cv-quotes"></div>' +
          '<p id="cv-cmt-empty" class="cv-note">لسه مفيش كومنتات منشورة. كن أول واحد.</p>' +
        '</div>' +
      '</div>' +
    '</div>';


  var CSS =
    '#comments{overflow-x:hidden}' +
    '#comments .cv-sec-head{opacity:1!important;transform:none!important}' +
    '#comments .cv-tag{color:#3ddc84}' +
    '#comments .cv-field label{color:#a7c2b4;font-size:14px;display:block;margin-bottom:8px}' +
    '#comments .cv-field label small{color:#6f8a7d;font-size:12px}' +
    '#comments .cv-note{color:#8aa398}' +
    '#comments .cv-in::placeholder{color:#5d7a6c;opacity:1}' +
    '#comments textarea.cv-in{min-height:120px;resize:vertical}' +
    '#comments .cv-msg-l{color:#3ddc84}' +
    '#comments .cv-book>*+*{margin-top:44px}' +
    '#comments .cv-msg-l{color:#3ddc84;letter-spacing:.06em;display:inline-block;margin:0 0 12px}' +
    '#comments .cv-book{display:block}' +
    '#comments h2.cv-display{color:#e8f2ec}' +
    '#comments .cv-sub{color:#8aa398}' +
    '#comments .cv-quotes{display:grid;grid-template-columns:1fr;gap:12px;margin-top:14px}' +
    '#comments .cv-quote{background:#0b1310;border:1px solid #1d2b24;border-radius:14px;padding:14px 16px;margin:0;max-width:100%}' +
    '#comments .cv-quote blockquote{color:#d7e6dd;margin:0;font-size:15px;line-height:1.9;word-break:break-word}' +
    '#comments .cv-quote figcaption{margin-top:10px}' +
    '#comments .cv-quote figcaption strong{color:#3ddc84;font-size:13px}' +
    '#comments .cv-qm{color:#3ddc84;opacity:.7}' +
    '#comments #cv-cmt-msg{margin-top:10px}' +
    '#comments .cv-form .cv-in{background:#060d0a;border:1px solid #1d2b24;color:#e8f2ec}' +
    '#cv-extra-courses .cv-cards{grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}' +
    '#cv-extra-courses .cv-tease{color:#8aa398;margin:4px 0 18px;font-size:15px;line-height:1.9}' +
    '#cv-extra-courses .cv-card.soon{background:linear-gradient(180deg,rgba(61,220,132,.05),rgba(6,13,10,0))}' +
    '#cv-extra-courses .cv-card.soon .cv-price{align-items:center;gap:10px}' +
    '#cv-extra-courses .cv-lock{color:#3ddc84;filter:blur(4px);opacity:.5;user-select:none}' +
    '#cv-extra-courses .cv-soon{color:#3ddc84;font-size:13px;letter-spacing:.12em;text-transform:uppercase}' +
    '#cv-extra-courses .cv-cur{display:inline-block;width:8px;height:14px;background:#3ddc84;margin-inline-start:6px;vertical-align:-2px;animation:cvblink 1.1s steps(1) infinite}' +
    '#cv-extra-courses .cv-btn.soon{opacity:.6;cursor:default;background:transparent;border:1px dashed #1d2b24;color:#8aa398}' +
    '@keyframes cvblink{0%,49%{opacity:1}50%,100%{opacity:0}}';
  function injectStyle() {
    if (document.getElementById('cv-cmt-style')) return;
    var st = document.createElement('style');
    st.id = 'cv-cmt-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function buildSection() {
    var sec = document.createElement('section');
    sec.id = 'comments';
    sec.className = 'cv-sec';
    sec.innerHTML = SECTION_HTML;
    return sec;
  }

  function esc(s) { return String(s == null ? '' : s); }

  function render(rows) {
    var listEl = document.getElementById('cv-cmt-list');
    var emptyEl = document.getElementById('cv-cmt-empty');
    if (!listEl) return;
    listEl.innerHTML = '';
    if (!rows || !rows.length) {
      if (emptyEl) emptyEl.style.display = '';
      return;
    }
    if (emptyEl) emptyEl.style.display = 'none';
    rows.forEach(function (c) {
      var fig = document.createElement('figure');
      fig.className = 'cv-quote';
      var mark = document.createElement('span');
      mark.className = 'cv-qm cv-mono';
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = '>_';
      var q = document.createElement('blockquote');
      q.setAttribute('dir', 'auto');
      q.textContent = esc(c.body);
      var cap = document.createElement('figcaption');
      var who = document.createElement('strong');
      who.textContent = esc(c.name) || 'زائر';
      cap.appendChild(who);
      fig.appendChild(mark);
      fig.appendChild(q);
      fig.appendChild(cap);
      listEl.appendChild(fig);
    });
  }

  function loadComments() {
    fetch(SB_URL + '/rest/v1/comments?select=name,body,created_at&approved=eq.true&order=created_at.desc&limit=100', { headers: HEAD })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(render)
      .catch(function () {});
  }

  function wire() {
    var formEl = document.getElementById('cv-cmt-form');
    var msgEl = document.getElementById('cv-cmt-msg');
    if (!formEl || formEl.dataset.wired) return;
    formEl.dataset.wired = '1';

    function say(t, ok) {
      if (!msgEl) return;
      msgEl.textContent = t;
      msgEl.style.color = ok ? '' : '#ff8a8a';
    }

    var lastPost = 0;
    formEl.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameEl = document.getElementById('cv-cmt-name');
      var bodyEl = document.getElementById('cv-cmt-body');
      var trap = document.getElementById('cv-cmt-web');
      if (trap && trap.value) return; /* honeypot: silently drop */
      var name = ((nameEl && nameEl.value) || '').trim().slice(0, 60);
      var body = ((bodyEl && bodyEl.value) || '').trim();
      if (body.length < 2) { say('اكتب رأيك الأول.', false); return; }
      if (body.length > 1000) { say('الرأي طويل أوي، خليه أقل من 1000 حرف.', false); return; }
      var now = Date.now();
      if (now - lastPost < 30000) { say('استنى شوية قبل ما تبعت تاني.', false); return; }
      var btn = document.getElementById('cv-cmt-send');
      if (btn) { btn.disabled = true; btn.textContent = 'بيبعت...'; }
      fetch(SB_URL + '/rest/v1/comments', {
        method: 'POST',
        headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ name: name, body: body })
      }).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        lastPost = Date.now();
        formEl.reset();
        say('وصلنا رأيك. هيظهر على الموقع بعد ما البشمهندس يراجعه.', true);
      }).catch(function () {
        say('حصلت مشكلة في الإرسال. جرب تاني بعد شوية.', false);
      }).then(function () {
        if (btn) { btn.disabled = false; btn.textContent = 'ابعت رأيك'; }
      });
    });
  }

  /* ---------- 3. extra courses added from admin ---------- */
  function placeCourses(sec) {
    if (sec.parentNode) return;
    var courses = document.querySelector('#courses');
    if (courses && courses.parentNode) courses.parentNode.insertBefore(sec, courses.nextSibling);
    else document.body.appendChild(sec);
  }

  function renderCourses(rows) {
    var sec = document.getElementById('cv-extra-courses');
    if (!sec) {
      sec = document.createElement('section');
      sec.id = 'cv-extra-courses';
      sec.className = 'cv-sec';
      sec.innerHTML = '<div class="cv-wrap"><div class="cv-sec-head">' +
        '<span class="cv-tag cv-mono">[01b] ./courses+</span>' +
        '<h2 class="cv-display">Dropping soon</h2>' +
        '<p class="cv-sub cv-tease">حاجة كبيرة جاية… خليك قريب <span class="cv-cur"></span></p></div>' +
        '<div class="cv-cards" id="cv-extra-grid"></div></div>';
    }
    var grid = sec.querySelector('#cv-extra-grid');
    grid.innerHTML = '';
    rows.forEach(function (c) {
      var art = document.createElement('article');
      art.className = 'cv-card';
      var top = document.createElement('div');
      top.className = 'cv-card-top cv-mono';
      var num = document.createElement('span');
      num.textContent = '+';
      var tag = document.createElement('span');
      tag.textContent = '/' + String(c.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 12);
      top.appendChild(num); top.appendChild(tag);
      var name = document.createElement('h3');
      name.className = 'cv-name';
      name.textContent = c.title || '';
      art.appendChild(top); art.appendChild(name);
      if (c.note) {
        var note = document.createElement('p');
        note.className = 'cv-body';
        note.textContent = c.note;
        art.appendChild(note);
      }
      if (c.duration) {
        var dur = document.createElement('p');
        dur.className = 'cv-dur';
        var bdi = document.createElement('bdi');
        bdi.textContent = c.duration;
        dur.appendChild(document.createTextNode('المدة: '));
        dur.appendChild(bdi);
        art.appendChild(dur);
      }
      var isSoon = !String(c.price == null ? '' : c.price).trim();
      if (isSoon) art.classList.add('soon');
      var price = document.createElement('div');
      price.className = 'cv-price';
      if (!isSoon) {
        var strong = document.createElement('strong');
        var num2 = document.createElement('bdi');
        num2.textContent = c.price;
        strong.appendChild(num2);
        var unit = document.createElement('span');
        unit.textContent = 'جنيه في الشهر';
        price.appendChild(strong); price.appendChild(unit);
      } else {
        var lock = document.createElement('strong');
        lock.className = 'cv-lock';
        lock.setAttribute('aria-hidden', 'true');
        lock.textContent = '000';
        var soon = document.createElement('span');
        soon.className = 'cv-soon cv-mono';
        soon.appendChild(document.createTextNode('Dropping soon'));
        var cur = document.createElement('span');
        cur.className = 'cv-cur';
        soon.appendChild(cur);
        price.appendChild(lock); price.appendChild(soon);
      }
      art.appendChild(price);
      var btn = document.createElement('button');
      btn.type = 'button';
      if (isSoon) {
        btn.className = 'cv-btn soon';
        btn.disabled = true;
        btn.textContent = 'خليك متابع';
      } else {
        btn.className = 'cv-btn primary';
        btn.textContent = 'احجز';
        btn.addEventListener('click', function () {
          var book = document.getElementById('book');
          if (book) book.scrollIntoView({ behavior: 'smooth' });
        });
      }
      art.appendChild(btn);
      grid.appendChild(art);
    });
    placeCourses(sec);
  }

  function loadExtraCourses() {
    fetch(SB_URL + '/rest/v1/extra_courses?select=title,price,duration,note&visible=eq.true&order=sort.asc,created_at.asc', { headers: HEAD })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) { if (rows && rows.length) renderCourses(rows); })
      .catch(function () {});
  }

  /* ---------- 4. visits + bookings ---------- */
  function deviceInfo() {
    var ua = navigator.userAgent || '';
    var dev = 'كمبيوتر';
    if (/iPad|Tablet/i.test(ua)) dev = 'تابلت';
    else if (/Mobi|Android|iPhone/i.test(ua)) dev = 'موبايل';
    var os = '';
    if (/iPhone|iPad|iOS/i.test(ua)) os = 'iOS';
    else if (/Android/i.test(ua)) os = 'Android';
    else if (/Mac OS X/i.test(ua)) os = 'Mac';
    else if (/Windows/i.test(ua)) os = 'Windows';
    else if (/Linux/i.test(ua)) os = 'Linux';
    return dev + (os ? ' · ' + os : '');
  }

  function regionInfo() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      return tz.replace('_', ' ');
    } catch (e) { return ''; }
  }

  function trackHit() {
    try {
      if (localStorage.getItem('cv_admin_device') === '1') return;
      if (sessionStorage.getItem('cv_hit')) return;
      sessionStorage.setItem('cv_hit', '1');
    } catch (e) {}
    try {
      fetch(SB_URL + '/rest/v1/site_hits', {
        method: 'POST',
        headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ path: location.pathname || '/', device: deviceInfo(), region: regionInfo() })
      }).catch(function () {});
    } catch (e) {}
  }

  function bookingPayload() {
    var val = function (id) { var el = document.getElementById(id); return el ? el.value : ''; };
    var sel = document.getElementById('cv-course');
    var course = '';
    if (sel && sel.selectedIndex > -1) course = sel.options[sel.selectedIndex].text || '';
    return { name: (val('cv-name') || '').trim(), phone: (val('cv-phone') || '').trim(), course: course, note: (val('cv-note') || '').trim() };
  }

  function wireBooking() {
    if (window.__cvBkWired) return;
    window.__cvBkWired = 1;
    document.addEventListener('click', function (ev) {
      var t = ev.target;
      var a = t && t.closest ? t.closest('a[href*="wa.me"]') : null;
      var book = document.getElementById('book');
      if (!a || !book || !book.contains(a)) return;
      var hp = document.getElementById('cv-hp');
      if (hp && hp.value) return;
      var p = bookingPayload();
      if (!p.name || !p.phone) return;
      /* the app rewrites the message itself after this; we fix it in the bubble phase below */
      try {
        var last = parseInt(localStorage.getItem('cv_bk_ts') || '0', 10);
        if (Date.now() - last < 30000) return;
        localStorage.setItem('cv_bk_ts', String(Date.now()));
      } catch (e) {}
      try {
        fetch(SB_URL + '/rest/v1/bookings', {
          method: 'POST',
          keepalive: true,
          headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
          body: JSON.stringify(p)
        }).catch(function () {});
      } catch (e) {}
    }, true);

    /* bubble phase: after the app validated and saved, we take over the navigation
       so the WhatsApp message carries the price from the admin panel */
    document.addEventListener('click', function (ev) {
      if (ev.defaultPrevented) return;
      var t = ev.target;
      var a = t && t.closest ? t.closest('a[href*="wa.me"]') : null;
      var book = document.getElementById('book');
      if (!a || !book || !book.contains(a)) return;
      var selEl = document.getElementById('cv-course');
      var courseVal = selEl ? selEl.value : '';
      var price = priceFor(courseVal);
      if (!price) return;
      var p = bookingPayload();
      if (!p.name || p.name.trim().length < 2) return;
      if (String(p.phone).replace(/\D/g, '').length < 10) return;
      if (!courseVal) return;
      var when = new Date().toLocaleString('ar-EG');
      var msg = 'حجز جديد من موقع Codevia\nالاسم: ' + p.name + '\nالموبايل: ' + p.phone +
        '\nالمطلوب: ' + (p.course || '') + '\nالسعر: ' + price + ' جنيه' +
        (courseVal.indexOf('rev-') === 0 ? ' للمادة' : ' في الشهر') +
        '\nملاحظة: ' + (p.note || 'لا يوجد') + '\nوقت الحجز: ' + when;
      var phoneM = (a.getAttribute('href') || '').match(/wa\.me\/(\d+)/);
      var url = 'https://wa.me/' + (phoneM ? phoneM[1] : '') + '?text=' + encodeURIComponent(msg);
      ev.preventDefault();
      window.open(url, '_blank', 'noopener');
    }, false);

    var tries = 0;
    (function inject() {
      var form = document.querySelector('#book .cv-form');
      if (form && !document.getElementById('cv-hp')) {
        var hp = document.createElement('input');
        hp.type = 'text';
        hp.id = 'cv-hp';
        hp.name = 'company';
        hp.setAttribute('tabindex', '-1');
        hp.setAttribute('autocomplete', 'off');
        hp.setAttribute('aria-hidden', 'true');
        hp.style.cssText = 'position:absolute;left:-9999px;top:0;width:1px;height:1px;opacity:0';
        form.appendChild(hp);
        return;
      }
      if (tries++ < 20) setTimeout(inject, 1000);
    })();
  }

  /* ---------- 5. extra instructors ---------- */
  function renderInstructors(rows) {
    var host = document.querySelector('.cv-teacher');
    if (!host || !host.parentNode) return;
    var sec = document.getElementById('cv-instructors');
    if (!sec) {
      sec = document.createElement('section');
      sec.id = 'cv-instructors';
      sec.className = 'cv-sec';
      var w0 = document.createElement('div');
      w0.className = 'cv-wrap';
      sec.appendChild(w0);
      host.parentNode.insertBefore(sec, host.nextSibling);
    }
    var wrap = sec.querySelector('.cv-wrap');
    wrap.innerHTML = '';
    rows.forEach(function (p) {
      var card = document.createElement('div');
      card.className = 'cv-teacher';
      card.style.marginTop = '24px';
      if (p.photo) {
        var pic = document.createElement('div');
        pic.className = 'cv-pic';
        var img = document.createElement('img');
        img.src = p.photo;
        img.alt = p.name || '';
        img.className = 'cv-photo';
        img.loading = 'lazy';
        pic.appendChild(img);
        var cap = document.createElement('span');
        cap.className = 'cap cv-mono';
        cap.textContent = '// instructor';
        pic.appendChild(cap);
        card.appendChild(pic);
      }
      var who = document.createElement('div');
      who.className = 'cv-who';
      var tag = document.createElement('span');
      tag.className = 'cv-tag cv-mono';
      tag.textContent = '[04] $ whoami';
      who.appendChild(tag);
      var first = document.createElement('p');
      first.className = 'cv-first cv-mono';
      first.dir = 'ltr';
      first.lang = 'en';
      first.textContent = 'INSTRUCTOR';
      who.appendChild(first);
      var name = document.createElement('h3');
      name.className = 'cv-name3';
      name.dir = 'auto';
      var parts = String(p.name || '').trim().split(' ');
      var a = document.createElement('span');
      a.textContent = parts[0] || '';
      name.appendChild(a);
      if (parts.length > 1) {
        var b = document.createElement('span');
        b.className = 'o';
        b.textContent = parts.slice(1).join(' ');
        name.appendChild(b);
      }
      who.appendChild(name);
      if (p.title) {
        var t = document.createElement('p');
        t.style.color = '#3ddc84';
        t.textContent = p.title;
        who.appendChild(t);
      }
      if (p.bio) {
        var bio = document.createElement('p');
        bio.textContent = p.bio;
        who.appendChild(bio);
      }
      card.appendChild(who);
      wrap.appendChild(card);
    });
  }

  function loadInstructors() {
    fetch(SB_URL + '/rest/v1/instructors?select=name,title,bio,photo&visible=eq.true&order=sort.asc,created_at.asc', { headers: HEAD })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) { if (rows && rows.length) renderInstructors(rows); })
      .catch(function () {});
  }

  /* ---------- game card (codivia) ---------- */
  function placeGame() {
    if (document.getElementById('cv-game')) return;
    var courses = document.querySelector('#courses');
    if (!courses || !courses.parentNode) return;
    if (!document.getElementById('cv-game-style')) {
      var st = document.createElement('style');
      st.id = 'cv-game-style';
      st.textContent = '#cv-game-card{display:block;text-decoration:none;color:inherit;grid-column:1/-1}' +
        '#cv-game-card .cv-btn{display:inline-block;margin-top:10px}';
      document.head.appendChild(st);
    }
    var sec = document.createElement('section');
    sec.id = 'cv-game';
    sec.className = 'cv-sec';
    sec.innerHTML = '<div class="cv-wrap"><div class="cv-cards">' +
      '<a id="cv-game-card" class="cv-card" href="/codivia/">' +
      '<div class="cv-card-top cv-mono"><span>\u25B6</span><span>/game</span></div>' +
      '<h3 dir="ltr" class="cv-name cv-mono">codivia</h3>' +
      '<p class="cv-body">\u0644\u0639\u0628\u0629 \u0623\u0633\u0626\u0644\u0629 \u0628\u0631\u0645\u062c\u0629 \u0628\u0627\u0644\u0639\u0631\u0628\u064a: \u0627\u062e\u062a\u0627\u0631 \u0645\u0633\u0627\u0631\u0643\u060c \u062c\u0627\u0648\u0628 \u0661\u0665 \u0633\u0624\u0627\u0644\u060c \u0648\u0648\u0633\u0627\u0626\u0644 \u0645\u0633\u0627\u0639\u062f\u0629. \u0645\u062c\u0627\u0646\u064a\u0629 \u0648\u0628\u062a\u0634\u062a\u063a\u0644 \u0645\u0646 \u063a\u064a\u0631 \u0646\u062a.</p>' +
      '<span class="cv-btn primary">\u0627\u0644\u0639\u0628 \u062f\u0644\u0648\u0642\u062a\u064a</span>' +
      '</a></div></div>';
    courses.parentNode.insertBefore(sec, courses.nextSibling);
  }

  var gameWatcher = null;
  function watchGame() {
    if (!gameWatcher) {
      gameWatcher = new MutationObserver(placeGame);
      gameWatcher.observe(document.body, { childList: true, subtree: true });
    }
    placeGame();
  }

  var courseWatcher = null;
  function watchCourses() {
    if (courseWatcher) return;
    courseWatcher = new MutationObserver(function () {
      var sec = document.getElementById('cv-extra-courses');
      if (sec && !sec.parentNode) placeCourses(sec);
    });
    courseWatcher.observe(document.body, { childList: true, subtree: true });
  }

  function mount() {
    if (document.getElementById('comments')) return false;
    injectStyle();
    var sec = buildSection();
    document.body.appendChild(sec);
    wire();
    loadComments();
    loadExtraCourses();
    loadInstructors();
    watchCourses();
    watchGame();
    trackHit();
    wireBooking();
    return true;
  }

  /* the page is a Preact app that re-renders inside #root, so the comments
     section lives at the end of <body>, outside the app's control */
  function ensure() { mount(); }
  ensure();
  window.addEventListener('load', ensure);
  setTimeout(ensure, 600);
  setTimeout(ensure, 2000);

  applyContent();
})();
