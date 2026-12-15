/* Footer: last site update time and short commit hash, from the GitHub API. */
(function () {
  var el = document.getElementById('version');
  if (!el) return;
  var et = document.documentElement.lang === 'et';
  fetch('https://api.github.com/repos/teadur/gj-ee-website/commits/main', { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function (c) {
      var d = new Date(c.commit.committer.date);
      var when = new Intl.DateTimeFormat(et ? 'et-EE' : 'en-GB', {
        timeZone: 'Europe/Tallinn', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
      }).format(d);
      var a = document.createElement('a');
      a.href = c.html_url; a.textContent = c.sha.slice(0, 7);
      a.rel = 'noopener'; a.target = '_blank';
      el.textContent = (et ? 'Uuendatud ' : 'Updated ') + when + ' · ';
      el.appendChild(a);
      el.hidden = false;
    })
    .catch(function () {});
})();
