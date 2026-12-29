// GitHub Pages SPA routing fallback:
// Ubah pathSegmentsToKeep menjadi 1 jika deploy sementara di https://username.github.io/nama-repo/
// Biarkan 0 jika menggunakan custom domain di root (https://domainanda.com/).
(function () {
  var pathSegmentsToKeep = 0;
  var l = window.location;
  try {
    var baseSegments = l.pathname.split('/').slice(0, 1 + pathSegmentsToKeep).join('/');
    var remainder = l.pathname
      .slice(1)
      .split('/')
      .slice(pathSegmentsToKeep)
      .join('/')
      .replace(/^\/+/, '')
      .replace(/&/g, '~and~');
    var query = l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : '';
    var port = l.port ? ':' + l.port : '';
    var target = l.protocol + '//' + l.hostname + port + baseSegments + '/?/' + remainder + query + l.hash;
    var resolved = new URL(target, l.origin);
    if (resolved.origin === l.origin) {
      l.replace(resolved.href);
    }
  } catch {
    // Fallback aman ke root origin jika URL tidak valid
    l.replace(l.origin + '/');
  }
})();
