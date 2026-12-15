/* Google Analytics 4, loaded only after the visitor clicks Accept.
   Nothing from Google loads and no cookies are set before that. */
(function () {
  var GA_ID = 'G-SS7QXBPWB7'; // GA4 measurement ID
  var KEY = 'gj-consent';      // localStorage: "granted" | "denied"
  var T = {
    et: { text: 'Kasutame Google Analyticsi küpsiseid, et näha, kuidas lehte kasutatakse. Need lülituvad sisse ainult teie nõusolekul.', accept: 'Nõustun', decline: 'Keeldun' },
    en: { text: 'We use Google Analytics cookies to see how the site is used. They are only set if you agree.', accept: 'Accept', decline: 'Decline' }
  };
  var t = T[document.documentElement.lang] || T.en;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var loaded = false;
  function loadGA() {
    if (loaded) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }
  function clearGA() {
    window['ga-disable-' + GA_ID] = true;
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_ga/.test(n)) {
        ['', '; domain=' + location.hostname, '; domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (d) {
          document.cookie = n + '=; Max-Age=0; path=/' + d;
        });
      }
    });
  }

  function banner() {
    if (document.getElementById('consent')) return;
    var b = document.createElement('div');
    b.id = 'consent'; b.className = 'consent'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-live', 'polite');
    b.innerHTML = '<p></p><div class="consent-btns"><button type="button" data-v="denied"></button><button type="button" data-v="granted"></button></div>';
    b.querySelector('p').textContent = t.text;
    b.querySelector('[data-v=denied]').textContent = t.decline;
    b.querySelector('[data-v=granted]').textContent = t.accept;
    b.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-v');
      if (!v) return;
      var was = get(); set(v); b.remove();
      if (v === 'granted') loadGA();
      else { clearGA(); if (was === 'granted') location.reload(); }
    });
    document.body.appendChild(b);
  }

  var c = get();
  if (c === 'granted') loadGA();
  else if (c !== 'denied') banner();

  // Footer link lets visitors change their choice later
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-consent-open]')) { e.preventDefault(); banner(); }
  });
})();
