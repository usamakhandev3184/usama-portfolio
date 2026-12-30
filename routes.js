// GitHub Pages serves the same files with or without their .html extension.
(() => {
  if (location.hostname === 'usamakhandev3184.github.io') {
    if (/\.html$/.test(location.pathname)) {
      const path = location.pathname.slice(0, -5);
      history.replaceState(history.state, '', path + location.search + location.hash);
    }
    return;
  }
  // Local previews and static servers without extensionless routing.
  for (const a of document.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href');
    if (/^[a-z-]+(?:[?#]|$)/.test(href)) {
      a.setAttribute('href', href.replace(/^[a-z-]+/, '$&.html'));
    }
  }
})();
