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
      if (['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED'].indexOf(all[j].tagName) > -1) {
        all[j].parentNode.removeChild(all[j]);
      }
    }
    return box.innerHTML;
  }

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

  /* ---------- 2. comments ---------- */
  var listEl = document.getElementById('cv-cmt-list');
  var emptyEl = document.getElementById('cv-cmt-empty');
  var formEl = document.getElementById('cv-cmt-form');
  if (!listEl || !formEl) return;

  function esc(s) { return String(s == null ? '' : s); }

  function render(rows) {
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

  function load() {
    fetch(SB_URL + '/rest/v1/comments?select=name,body,created_at&approved=eq.true&order=created_at.desc&limit=100', { headers: HEAD })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(render)
      .catch(function () {});
  }
  load();

  var msgEl = document.getElementById('cv-cmt-msg');
  function say(t, ok) {
    if (!msgEl) return;
    msgEl.textContent = t;
    msgEl.style.color = ok ? '' : '#ff8a8a';
  }

  var lastPost = 0;
  formEl.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = (document.getElementById('cv-cmt-name') || {}).value || '';
    var body = (document.getElementById('cv-cmt-body') || {}).value || '';
    var trap = document.getElementById('cv-cmt-web');
    if (trap && trap.value) return; /* honeypot filled: silently ignore */
    name = name.trim().slice(0, 60);
    body = body.trim();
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
      say('وصلنا رأيك. هيظهر على الموقع بعد ما أحمد يراجعه.', true);
    }).catch(function () {
      say('حصلت مشكلة في الإرسال. جرب تاني بعد شوية.', false);
    }).then(function () {
      if (btn) { btn.disabled = false; btn.textContent = 'ابعت رأيك'; }
    });
  });
})();
