// Memulihkan path SPA yang diarahkan dari public/404.html di GitHub Pages dengan validasi same-origin
(function (l) {
  if (!l.search || l.search[1] !== '/') return;
  try {
    var decoded = l.search
      .slice(1)
      .split('&')
      .map(function (s) {
        return s.replace(/~and~/g, '&');
      })
      .join('?')
      .replace(/^\/+/, '/');
    var basePath = l.pathname.endsWith('/') ? l.pathname.slice(0, -1) : l.pathname;
    var candidate = basePath + decoded + l.hash;
    var resolved = new URL(candidate, l.origin);
    if (resolved.origin === l.origin) {
      window.history.replaceState(null, '', resolved.pathname + resolved.search + resolved.hash);
    }
  } catch {
    // Abaikan jika history API atau URL tidak valid
  }
})(window.location);
