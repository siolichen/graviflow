/* 諮詢頁：載入可約時間、送出表單。
   GF_CONSULT_API 填 Google Apps Script 部署後的網址（/exec 結尾）。
   還沒填時：本機預覽用示範時間；正式網站改請客人加 LINE，不會假裝約成功。 */
(function () {
  var GF_CONSULT_API = 'https://script.google.com/macros/s/AKfycbzvKsVbBb23X0Wab737vkJPa81TtEQNrIktiJj5i0YB1F3QbQ27WbD2loyWg9kE9hqffA/exec';

  var LINE_ID = '@173lrrhc';
  var LINE_ADD = 'https://line.me/R/ti/p/' + LINE_ID;
  var isLocal = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var DEMO = !GF_CONSULT_API && isLocal;
  var FIRST_DAYS = 3;
  var root, slots = [], picked = '', showAll = false, sending = false;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s) { return root.querySelector(s); }
  /* iso 固定是台灣時間，例如 2027-01-02T14:00:00+08:00，直接拆字串，不受客人所在時區影響 */
  function dayText(iso) {
    var p = iso.slice(0, 10).split('-').map(Number);
    return p[1] + '/' + p[2] + '（' + '日一二三四五六'[new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay()] + '）';
  }
  function whenText(iso) { return dayText(iso) + iso.slice(11, 16); }

  /* 只給本機預覽用；正式的時段在 consult-backend/Code.gs */
  function demoSlots() {
    var pm = ['14:00', '15:00', '16:00'], hours = { 1: ['09:00', '10:00', '11:00'], 2: ['20:00', '21:00'], 3: pm, 6: pm, 0: pm }, out = [];
    for (var d = new Date('2027-01-04T00:00:00Z'); d <= new Date('2027-01-17T00:00:00Z'); d = new Date(+d + 864e5)) {
      (hours[d.getUTCDay()] || []).forEach(function (t) { out.push(d.toISOString().slice(0, 10) + 'T' + t + ':00+08:00'); });
    }
    return out;
  }

  function call(body) {
    if (DEMO) {
      return new Promise(function (ok) {
        setTimeout(function () { ok(body ? { ok: true, mode: body.slot === 'other' ? 'request' : 'booked', slot: body.slot, mailed: true } : { ok: true, slots: demoSlots() }); }, 500);
      });
    }
    if (!GF_CONSULT_API) return Promise.reject(new Error('not-ready'));
    var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 45000);
    /* text/plain 可以避開瀏覽器的預先檢查，Apps Script 才收得到 */
    var opt = body ? { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), signal: ctl.signal } : { signal: ctl.signal };
    return fetch(GF_CONSULT_API + (body ? '' : '?t=' + Date.now()), opt)
      .then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); })
      .finally(function () { clearTimeout(t); });
  }

  function formHtml() {
    return '<form class="gf-c-form" novalidate>' +
      '<div class="gf-c-field"><label for="c-name">怎麼稱呼你？</label><input id="c-name" name="name" type="text" maxlength="40" autocomplete="name" placeholder="名字或暱稱都可以"><p class="gf-c-err" data-err="name"></p></div>' +
      '<div class="gf-c-field"><label for="c-email">Email <small>確認信和會議連結會寄到這裡</small></label><input id="c-email" name="email" type="email" maxlength="120" autocomplete="email" inputmode="email" placeholder="你常用的信箱"><p class="gf-c-err" data-err="email"></p></div>' +
      '<div class="gf-c-field"><label for="c-work">你教什麼，或提供什麼服務？</label><input id="c-work" name="work" type="text" maxlength="200" placeholder="一句話就好"><p class="gf-c-err" data-err="work"></p></div>' +
      '<div class="gf-c-field"><label for="c-url">你的網站或社群網址 <small>選填</small></label><input id="c-url" name="url" type="text" maxlength="300" inputmode="url" autocapitalize="off" placeholder="貼一個你最常更新的"></div>' +
      '<div class="gf-c-field"><label for="c-need">現在最想解決什麼？</label><textarea id="c-need" name="need" rows="4" maxlength="1500" placeholder="例如：來詢問的人一直差不多、進階課沒什麼人報、想做網站但不知道從哪開始"></textarea><p class="gf-c-err" data-err="need"></p></div>' +
      '<div class="gf-c-trap" aria-hidden="true"><label>請留空<input name="company" type="text" tabindex="-1" autocomplete="off"></label></div>' +
      '<fieldset class="gf-c-times"><legend>選一個方便的時間 <small>台灣時間，線上聊 30 分鐘</small></legend><div data-times aria-live="polite"></div><p class="gf-c-err" data-err="slot"></p></fieldset>' +
      '<label class="gf-c-check"><input name="news" type="checkbox"><span>我也想收到 Oli 的電子報</span></label>' +
      '<p class="gf-c-err gf-c-formerr" data-err="form" role="alert"></p>' +
      '<button class="gf-c-submit" type="submit">就約這個時間</button>' +
      '<p class="gf-c-note">資料只用來準備這次諮詢；有勾選電子報，才會寄電子報給你。詳細請看<a href="privacy.html">隱私權政策</a>。</p>' +
      '</form>';
  }

  var otherText = ''; /* 重畫時間時，保留對方已經寫的字 */
  function drawTimes(state) {
    var box = $('[data-times]'); if (!box) return;
    if (state === 'loading') { box.innerHTML = '<p class="gf-c-wait">正在找可以約的時間…</p>'; return; }
    if (state === 'error') {
      box.innerHTML = '<p class="gf-c-wait">現在讀不到可以約的時間。你可以<button type="button" class="gf-c-link" data-retry>再試一次</button>，或<a href="' + LINE_ADD + '" target="_blank" rel="noopener">加 LINE 跟我約</a>。</p>';
      return;
    }
    var days = [], map = {};
    slots.forEach(function (s) { var d = s.slice(0, 10); if (!map[d]) { map[d] = []; days.push(d); } map[d].push(s); });
    var html = days.length ? '' : '<p class="gf-c-wait">目前沒有可以直接選的時間。點下面的按鈕，寫下你方便的時間，我會主動聯絡你。</p>';
    (showAll ? days : days.slice(0, FIRST_DAYS)).forEach(function (d) {
      html += '<div class="gf-c-day"><span>' + dayText(d) + '</span><div>' + map[d].map(function (s) {
        return '<button type="button" class="gf-c-slot" data-slot="' + esc(s) + '" aria-pressed="' + (picked === s) + '" aria-label="' + esc(whenText(s)) + '">' + s.slice(11, 16) + '</button>';
      }).join('') + '</div></div>';
    });
    html += '<div class="gf-c-more">' + (!showAll && days.length > FIRST_DAYS ? '<button type="button" class="gf-c-link" data-more>看更多日期</button>' : '') +
      '<button type="button" class="gf-c-link gf-c-other" data-slot="other" aria-pressed="' + (picked === 'other') + '">這些時間都不方便</button></div>';
    if (picked === 'other') html += '<div class="gf-c-field gf-c-otherbox"><label for="c-other">方便的時間，或其他想說的話</label><textarea id="c-other" name="other" rows="4" maxlength="500" aria-describedby="c-other-note" placeholder="例如：平日晚上 8 點後都可以，或想先用 LINE 聊"></textarea><p class="gf-c-note" id="c-other-note">送出後，我會主動聯絡你。</p></div>';
    var old = $('#c-other'); if (old) otherText = old.value;
    box.innerHTML = html;
    var now = $('#c-other'); if (now) now.value = otherText;
    var b = $('button.gf-c-submit'); if (b && !sending) b.textContent = picked === 'other' ? '送出，請 Oli 聯絡我' : '就約這個時間';
  }

  function load() {
    drawTimes('loading');
    return call().then(function (r) {
      if (!r || !r.ok) throw new Error('bad');
      slots = r.slots || [];
      if (picked !== 'other' && slots.indexOf(picked) < 0) picked = '';
      drawTimes();
    }).catch(function () { slots = []; picked = ''; drawTimes('error'); });
  }

  function err(k, msg) {
    var p = $('[data-err="' + k + '"]'); if (p) p.textContent = msg || '';
    var i = $('[name="' + k + '"]'); if (i) { if (msg) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); }
  }

  function submit(e) {
    e.preventDefault(); if (sending) return;
    var f = e.target, v = function (n) { return f.elements[n] ? f.elements[n].value.trim() : ''; };
    var d = { name: v('name'), email: v('email'), work: v('work'), url: v('url'), need: v('need'), other: v('other'), company: v('company'), news: f.elements.news.checked, slot: picked };
    var bad = {
      name: d.name ? '' : '寫一個我可以稱呼你的名字',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email) ? '' : '這個 Email 好像不完整，再看一下',
      work: d.work ? '' : '簡單寫一句就好',
      need: d.need ? '' : '想到什麼就寫什麼，一句也可以',
      slot: !d.slot ? '選一個時間，或點「這些時間都不方便」' : (d.slot === 'other' && !d.other ? '寫下方便的時間，或想跟我說的話' : '')
    };
    var first = '';
    Object.keys(bad).forEach(function (k) { err(k, bad[k]); if (bad[k] && !first) first = k; });
    err('form', '');
    if (first) { var t = first === 'slot' ? $('.gf-c-times') : $('[name="' + first + '"]'); if (first !== 'slot') t.focus({ preventScroll: true }); t.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }

    sending = true;
    var b = $('button.gf-c-submit'); b.disabled = true; b.textContent = '正在送出…';
    call(d).then(function (r) {
      if (r && r.ok) return done(d, r);
      if (r && r.error === 'taken') { err('slot', '這個時間剛剛被約走了，請再選一個。'); picked = ''; return load(); }
      err('form', r && r.error === 'limit' ? '這個 Email 已經約過了。要改時間，請加 LINE 找我。' : '沒有送出成功，請再試一次，或加 LINE 找我。');
    }).catch(function () {
      err('form', '沒有收到回應。先看一下信箱有沒有確認信，沒有的話再送一次，或加 LINE 找我。');
    }).finally(function () {
      sending = false; var x = $('button.gf-c-submit');
      if (x) { x.disabled = false; x.textContent = picked === 'other' ? '送出，請 Oli 聯絡我' : '就約這個時間'; }
    });
  }

  function done(d, r) {
    var booked = r.mode === 'booked', when = booked ? whenText(r.slot) : '';
    var msg = '嗨 Oli，我是' + d.name + '，' + (booked ? '約了 ' + when + '。' : '剛剛填了諮詢表。');
    var phone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    var line = phone ? 'https://line.me/R/oaMessage/' + encodeURIComponent(LINE_ID) + '/?' + encodeURIComponent(msg) : LINE_ADD;
    var mail = r.mailed === false
      ? (booked ? '不過確認信沒有寄成功，請加 LINE 找我，我把時間和會議連結傳給你。' : '不過確認信沒有寄成功，請加 LINE 找我，我們直接約時間。')
      : '確認信已經寄到 ' + esc(d.email) + (booked ? (r.link ? '，裡面有時間和會議連結。' : '。會議連結我會在諮詢前寄給你。') : '。') + '沒看到的話，先找一下垃圾信件。';
    root.innerHTML = '<div class="gf-c-done" tabindex="-1">' +
      '<p class="gf-c-tag">' + (booked ? '約好了' : '收到了') + '</p>' +
      '<h2>' + (booked ? when + ' 見' : '我會主動聯絡你') + '</h2>' +
      '<p>' + mail + '</p>' +
      '<div class="gf-c-line"><h3>最後一步：加 LINE</h3><p>' + (booked ? '臨時要改時間，或想先傳資料給我看，用 LINE 最快。' : '用 LINE 約時間最快。') + '加入後，把這句話傳給我，我就知道是你：</p>' +
      '<p class="gf-c-msg">' + esc(msg) + '</p>' +
      '<a class="gf-c-submit" href="' + esc(line) + '" target="_blank" rel="noopener">加 LINE</a>' +
      (phone ? '<p class="gf-c-note">沒有反應的話，點這裡<a href="' + LINE_ADD + '" target="_blank" rel="noopener">加好友</a>。</p>' : '') +
      '</div>' + (DEMO ? '<p class="gf-c-note">這是本機預覽，沒有真的約時間，也沒有寄信。</p>' : '') + '</div>';
    var box = $('.gf-c-done'); box.focus({ preventScroll: true });
    var y = root.getBoundingClientRect().top + window.scrollY - 110; window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }

  function mount(el) {
    root = el; root.innerHTML = formHtml();
    root.addEventListener('submit', submit);
    root.addEventListener('input', function (e) { if (e.target.name) err(e.target.name === 'other' ? 'slot' : e.target.name, ''); });
    root.addEventListener('click', function (e) {
      var s = e.target.closest('[data-slot]');
      if (s) { picked = s.getAttribute('data-slot'); err('slot', ''); drawTimes(); var n = picked === 'other' ? $('#c-other') : $('[data-slot="' + picked + '"]'); if (n) n.focus({ preventScroll: true }); return; }
      if (e.target.closest('[data-more]')) { showAll = true; drawTimes(); return; }
      if (e.target.closest('[data-retry]')) load();
    });
    load();
  }

  var tries = 0, timer = setInterval(function () {
    var el = document.getElementById('consult-app');
    if (el) { clearInterval(timer); mount(el); } else if (++tries > 200) clearInterval(timer);
  }, 50);
})();
