/* Codevia site: dynamic content + moderated comments (Supabase) */
(function () {
  var SB_URL = 'https://gklqulnkijiqgixfwwzx.supabase.co';
  var SB_KEY = 'sb_publishable_QQs2HT-_ileSEVzCCJ9WIg_8hbNBq6X';
  var HEAD = { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY };

  /* ---------- 1. editable content ---------- */
  var MAP = [
    ['hero_kicker', '.cv-kicker', 0],
    ['hero_title', '.cv-hero-copy h1.cv-display', 1],
    ['hero_lead', '.cv-lead', 0],
    ['courses_heading', '#courses h2.cv-display', 0],
    ['c1_price', '#courses .cv-card:nth-child(1) .cv-price strong', 0],
    ['c2_price', '#courses .cv-card:nth-child(2) .cv-price strong', 0],
    ['c3_price', '#courses .cv-card:nth-child(3) .cv-price strong', 0],
    ['c4_price', '#courses .cv-card:nth-child(4) .cv-price strong', 0],
    ['c1_dur', '#courses .cv-card:nth-child(1) .cv-dur bdi', 0],
    ['c2_dur', '#courses .cv-card:nth-child(2) .cv-dur bdi', 0],
    ['c3_dur', '#courses .cv-card:nth-child(3) .cv-dur bdi', 0],
    ['c4_dur', '#courses .cv-card:nth-child(4) .cv-dur bdi', 0],
    ['reviews_heading', '.cv-rev h2.cv-display', 0],
    ['reviews_sub', '.cv-rev .cv-sub', 0],
    ['reviews_price', '.cv-rev-price strong', 0],
    ['booking_sub', '#book .cv-sub', 0],
    ['pay_number', '.cv-paynum', 0],
    ['about_text', '#about .cv-body', 0]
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

  function applyContent() {
    fetch(SB_URL + '/rest/v1/site_content?select=key,value', { headers: HEAD })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) {
        if (!rows || !rows.length) return;
        var byKey = {};
        rows.forEach(function (r) { byKey[r.key] = r.value; });
        MAP.forEach(function (m) {
          var v = byKey[m[0]];
          if (v === undefined || v === null || v === '') return;
          var el = document.querySelector(m[1]);
          if (!el) return;
          if (m[2]) el.innerHTML = clean(v); else el.textContent = v;
        });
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
  function trackHit() {
    try {
      if (sessionStorage.getItem('cv_hit')) return;
      sessionStorage.setItem('cv_hit', '1');
    } catch (e) {}
    try {
      fetch(SB_URL + '/rest/v1/site_hits', {
        method: 'POST',
        headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ path: location.pathname })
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
    watchCourses();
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
