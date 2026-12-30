(() => {
  'use strict';

  const CONTACT = Object.freeze({
    name: 'Usama Khan',
    whatsapp: '923139791661',
    email: 'usamamajidpst@gmail.com',
    github: 'https://github.com/usamakhandev3184',
    linkedin: 'https://www.linkedin.com/in/usama-khan-full-stack-developer/',
    instagram: 'https://www.instagram.com/usamakhandev3184/',
    facebook: 'https://www.facebook.com/profile.php?id=61589979195833'
  });

  const root = document.documentElement;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const desktop = window.matchMedia('(min-width: 1060px)');
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const storage = {
    get(key) {
      try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch { /* storage is optional */ }
    }
  };
  root.classList.add('js');

  /* Theme
     Markup: <button class="theme-toggle" data-theme-toggle> icon(s) </button>.
     The preference is stored only where the browser allows localStorage. */
  function applyTheme(theme) {
    const selected = theme === 'light' ? 'light' : 'dark';
    root.dataset.theme = selected;
    $$('[data-theme-toggle]').forEach(button => {
      button.setAttribute('aria-label', 'Switch to ' + (selected === 'dark' ? 'light' : 'dark') + ' mode');
      button.setAttribute('aria-pressed', String(selected === 'light'));
      button.title = 'Switch to ' + (selected === 'dark' ? 'light' : 'dark') + ' mode';
    });
    const color = $('meta[name="theme-color"]');
    if (color) color.content = selected === 'light' ? '#F7F8FB' : '#0B1526';
  }

  function initTheme() {
    applyTheme(storage.get('usama-portfolio-theme') || root.dataset.theme || 'dark');
    $$('[data-theme-toggle]').forEach(button => {
      button.addEventListener('click', () => {
        const next = root.dataset.theme === 'light' ? 'dark' : 'light';
        applyTheme(next);
        storage.set('usama-portfolio-theme', next);
      });
    });
  }

  /* Shared navbar
     Keep the actual links as ordinary relative HTML links for no-JS navigation.
     Use [data-menu-toggle], [data-nav-links], .site-header, and an aria-controls ID. */
  function currentPage() {
    const pathname = decodeURIComponent(location.pathname);
    return (pathname.split('/').pop() || 'home').toLowerCase();
  }

  function initNavigation() {
    const toggle = $('[data-menu-toggle]');
    const menu = $('[data-nav-links]');
    const header = $('.site-header');
    $$('a.nav-link').forEach(link => {
      const page = new URL(link.href, location.href).pathname.split('/').pop() || 'home';
      if (page.toLowerCase().replace(/\.html$/, '') === currentPage().replace(/\.html$/, '')) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (!toggle || !menu) return;

    function setMenu(open, returnFocus = false) {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      if (returnFocus) toggle.focus();
    }
    setMenu(false);
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', event => {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') setMenu(false, true);
    });
    document.addEventListener('pointerdown', event => {
      if (toggle.getAttribute('aria-expanded') === 'true' && header && !header.contains(event.target)) setMenu(false);
    });
    desktop.addEventListener?.('change', () => setMenu(false));
  }

  /* Loader and smooth page-to-page transitions. Progressive enhancement only.
     Navigation uses real HTML files, and works for both file:// and HTTP(S). */
  function initLoader() {
    const loader = $('[data-loader]');
    try {
      if (sessionStorage.getItem('portfolio-seen')) return;
      sessionStorage.setItem('portfolio-seen', '1');
    } catch {}
    if (!loader || motion.matches || location.hash) return;
    loader.hidden = false;
    loader.classList.add('is-loading');
    loader.setAttribute('aria-hidden', 'true');
    const startedAt = performance.now();
    let done = false;
    const dismiss = () => {
      if (done) return;
      done = true;
      const delay = Math.max(0, 240 - (performance.now() - startedAt));
      setTimeout(() => {
        loader.classList.add('is-dismissing');
        setTimeout(() => {
          loader.classList.remove('is-loading', 'is-dismissing');
          loader.hidden = true;
        }, 280);
      }, delay);
    };
    if (document.readyState === 'complete') dismiss();
    else window.addEventListener('load', dismiss, { once: true });
    setTimeout(dismiss, 900); // do not keep the page blocked by a slow font or image
  }

  function initPageTransitions() {
    let leaving = false;
    const reset = () => {
      leaving = false;
      root.classList.remove('is-leaving');
    };
    window.addEventListener('pageshow', reset);
    document.addEventListener('click', event => {
      if (motion.matches || leaving || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a[href]');
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self') ||
          link.hasAttribute('data-no-transition')) return;
      const raw = link.getAttribute('href').trim();
      if (!raw || raw.startsWith('#') || !/^[a-z-]+(?:\.html)?(?:[?#]|$)/i.test(raw)) return;
      let destination;
      try { destination = new URL(raw, location.href); } catch { return; }
      if (!['http:', 'https:', 'file:'].includes(destination.protocol)) return;
      if (destination.protocol !== location.protocol || destination.origin !== location.origin) return;
      // file:// origins are null; compare the directory as well.
      const localDirectory = location.pathname.slice(0, location.pathname.lastIndexOf('/') + 1);
      const destinationDirectory = destination.pathname.slice(0, destination.pathname.lastIndexOf('/') + 1);
      if (localDirectory !== destinationDirectory) return;
      if (destination.pathname === location.pathname) return;
      event.preventDefault();
      leaving = true;
      root.classList.add('is-leaving');
      setTimeout(() => { location.href = destination.href; }, 185);
      // If another action cancels navigation, leave the original page usable.
      setTimeout(reset, 1600);
    });
  }

  /* One throttled scroll listener drives the header and progress line. */
  function initScrollProgress() {
    const bar = $('[data-scroll-progress]');
    const header = $('.site-header');
    let pending = false;
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
      if (bar) bar.style.setProperty('--progress', String(progress));
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
      pending = false;
    }
    function queue() {
      if (!pending) { pending = true; requestAnimationFrame(update); }
    }
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue, { passive: true });
    window.addEventListener('load', queue, { once: true });
  }

  /* Reveal: [data-reveal] + optional data-delay (ms). Content stays visible
     when JS, IntersectionObserver or motion effects are unavailable. */
  function initReveal() {
    if (!('IntersectionObserver' in window)) return;
    let observer;
    function refresh() {
      if (observer) observer.disconnect();
      if (motion.matches) { root.classList.remove('reveal-enabled'); return; }
      const section = document.querySelector('[data-view]:not([hidden])');
      if (!section) return;
      root.classList.add('reveal-enabled');
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }, {threshold:.08,rootMargin:'0px 0px -8px 0px'});
      for (const element of $$('[data-reveal]',section)) {
        if (element.closest('[hidden]')) continue;
        element.style.setProperty('--reveal-delay',clamp(Number(element.dataset.delay)||0,0,400)+'ms');
        if (element.getBoundingClientRect().top < innerHeight*.95) element.classList.add('is-visible');
        else observer.observe(element);
      }
    }
    document.addEventListener('portfolio:route-reveal',refresh);
    motion.addEventListener?.('change',refresh);
    refresh();
  }

  /* Typing effects: <span data-typing='["Web Developer","E-Commerce Specialist"]'
     aria-hidden="true">Web Developer</span>. Include a separate sr-only static
     description in the page so screen readers are never reading each character. */
  function initTyping() {
    for (const element of $$('[data-typing]')) {
      let words;
      try { words = JSON.parse(element.dataset.typing); } catch { continue; }
      if (!Array.isArray(words) || !words.every(word => typeof word === 'string' && word.length)) continue;
      const original = element.textContent || words[0];
      element.setAttribute('aria-hidden', 'true');
      if (motion.matches) { element.textContent = original; continue; }
      let word = 0, count = words[0].length, deleting = true;
      let timer = 0;
      element.textContent = words[0];
      function tick() {
        if (motion.matches) { element.textContent = original; return; }
        if (document.hidden) { timer = setTimeout(tick, 700); return; }
        const current = Array.from(words[word]);
        if (deleting) {
          count = Math.max(0, count - 1);
          element.textContent = current.slice(0, count).join('');
          if (count === 0) {
            word = (word + 1) % words.length;
            deleting = false;
            timer = setTimeout(tick, 320);
          } else timer = setTimeout(tick, 36);
        } else {
          count = Math.min(current.length, count + 1);
          element.textContent = current.slice(0, count).join('');
          if (count >= current.length) {
            deleting = true;
            timer = setTimeout(tick, 1650);
          } else timer = setTimeout(tick, 67);
        }
      }
      timer = setTimeout(tick, 1500);
      motion.addEventListener?.('change', event => {
        clearTimeout(timer);
        element.textContent = original;
        if (!event.matches) {
          word = 0; count = words[0].length; deleting = true;
          element.textContent = words[0]; timer = setTimeout(tick, 1500);
        }
      });
      window.addEventListener('pagehide', () => clearTimeout(timer), { once: true });
    }
  }

  /* Tilt, pointer-controlled portrait and magnetic buttons.
     Data hooks: [data-tilt], [data-avatar], [data-avatar-stage], [data-magnetic].
     Use only fine pointers and never force motion on touch or keyboard users. */
  function initPointerEffects() {
    const resetTilt = element => {
      ['--tilt-x', '--tilt-y', '--glow-x', '--glow-y'].forEach(name => element.style.removeProperty(name));
    };
    for (const element of $$('[data-tilt], [data-avatar]')) {
      const avatar = element.hasAttribute('data-avatar');
      const area = avatar ? (element.closest('[data-avatar-stage]') || element) : element;
      let frame = 0;
      function reset() { cancelAnimationFrame(frame); resetTilt(element); }
      area.addEventListener('pointermove', event => {
        if (motion.matches || !finePointer.matches || event.pointerType === 'touch') return;
        const { clientX, clientY } = event;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const bounds = area.getBoundingClientRect();
          if (bounds.width === 0 || bounds.height === 0) return;
          const x = clamp((clientX - bounds.left) / bounds.width, 0, 1);
          const y = clamp((clientY - bounds.top) / bounds.height, 0, 1);
          const strength = avatar ? 5 : 5;
          element.style.setProperty('--tilt-x', ((.5 - y) * 2 * strength).toFixed(2) + 'deg');
          element.style.setProperty('--tilt-y', ((x - .5) * 2 * strength).toFixed(2) + 'deg');
          element.style.setProperty('--glow-x', (x * 100).toFixed(1) + '%');
          element.style.setProperty('--glow-y', (y * 100).toFixed(1) + '%');
        });
      }, { passive: true });
      area.addEventListener('pointerleave', reset);
      area.addEventListener('pointercancel', reset);
      window.addEventListener('blur', reset);
      motion.addEventListener?.('change', reset);
    }

    for (const element of $$('[data-magnetic]')) {
      function reset() { element.style.removeProperty('--mx'); element.style.removeProperty('--my'); }
      element.addEventListener('pointermove', event => {
        if (motion.matches || !finePointer.matches || event.pointerType === 'touch') return;
        const bounds = element.getBoundingClientRect();
        const x = (event.clientX - bounds.left - bounds.width / 2) * .15;
        const y = (event.clientY - bounds.top - bounds.height / 2) * .15;
        element.style.setProperty('--mx', clamp(x, -7, 7).toFixed(2) + 'px');
        element.style.setProperty('--my', clamp(y, -5, 5).toFixed(2) + 'px');
      }, { passive: true });
      element.addEventListener('pointerleave', reset);
      element.addEventListener('pointercancel', reset);
      element.addEventListener('blur', reset);
      motion.addEventListener?.('change', reset);
    }
  }

  /* Tabs: [data-tabs] contains buttons [role=tab][aria-controls] and panels
     [role=tabpanel]. ArrowLeft/Right, Home and End follow the ARIA tab pattern. */
  function initTabs(scope = document) {
    for (const group of $$('[data-tabs]', scope)) {
      if (group.dataset.tabsReady) continue;
      const tabs = $$('[role="tab"]', group).filter(tab => tab.closest('[data-tabs]') === group);
      if (!tabs.length) continue;
      group.dataset.tabsReady = 'true';
      function select(tab, focus = false) {
        tabs.forEach(item => {
          const active = item === tab;
          item.setAttribute('aria-selected', String(active));
          item.tabIndex = active ? 0 : -1;
          const panel = document.getElementById(item.getAttribute('aria-controls'));
          if (panel) panel.hidden = !active;
        });
        if (focus) tab.focus();
        tab.dispatchEvent(new CustomEvent('portfolio:tabchange', { bubbles: true, detail: { tab: tab.id } }));
      }
      tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => select(tab));
        tab.addEventListener('keydown', event => {
          let next;
          if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
          else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
          else if (event.key === 'Home') next = 0;
          else if (event.key === 'End') next = tabs.length - 1;
          else return;
          event.preventDefault();
          select(tabs[next], true);
        });
      });
      const service = new URLSearchParams(location.search).get('service');
      select(tabs.find(tab => tab.id === 'tab-' + service) || tabs.find(tab => tab.getAttribute('aria-selected') === 'true') || tabs[0]);
    }
  }

  /* Filter cards. Container [data-filter-group]; buttons [data-filter="all"],
     [data-filter="web"], etc.; cards [data-category="web ecommerce"].
     Optional [data-filter-count] is an aria-live count; [data-filter-empty]
     is shown only with zero matching results. Reusable by projects.js. */
  function initFilters(scope = document) {
    for (const group of $$('[data-filter-group]', scope)) {
      if (group.dataset.filterReady) continue;
      const buttons = $$('[data-filter]', group);
      if (!buttons.length) continue;
      group.dataset.filterReady = 'true';
      function apply(filter) {
        buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
        const cards = $$('[data-category]', group);
        let visible = 0;
        cards.forEach(card => {
          const categories = card.dataset.category.split(/[\s,]+/);
          const show = filter === 'all' || categories.includes(filter);
          const wasHidden = card.hidden;
          card.hidden = !show;
          card.classList.remove('is-filtered-in');
          if (show) {
            visible++;
            card.classList.add('is-visible');
            if (wasHidden && !motion.matches) requestAnimationFrame(() => card.classList.add('is-filtered-in'));
          }
        });
        const count = $('[data-filter-count]', group);
        const empty = $('[data-filter-empty]', group);
        if (count) count.textContent = visible + (visible === 1 ? ' item' : ' items') + ' shown';
        if (empty) empty.hidden = visible !== 0;
      }
      for (const button of buttons) button.addEventListener('click', () => apply(button.dataset.filter));
      apply(buttons.find(button => button.getAttribute('aria-pressed') === 'true')?.dataset.filter || 'all');
      group.addEventListener('portfolio:refresh-filter', () => {
        apply(buttons.find(button => button.getAttribute('aria-pressed') === 'true')?.dataset.filter || 'all');
      });
    }
  }

  /* Native dialog: [data-dialog-open="dialog-id"], <dialog id="dialog-id">,
     [data-dialog-close]. Case study content can be populated before open.
     Native dialogs handle keyboard focus trapping and Escape. */
  const openerMap = new WeakMap();
  function openDialog(dialog, opener = document.activeElement) {
    if (!dialog || typeof dialog.showModal !== 'function' || dialog.open) return false;
    openerMap.set(dialog, opener);
    dialog.showModal();
    document.body.classList.add('dialog-open');
    return true;
  }
  function closeDialog(dialog) { if (dialog?.open) dialog.close(); }

  function initDialogs() {
    for (const dialog of $$('dialog')) {
      dialog.addEventListener('close', () => {
        if (!$('dialog[open]')) document.body.classList.remove('dialog-open');
        const opener = openerMap.get(dialog);
        if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
      });
      dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) closeDialog(dialog);
      });
    }
    document.addEventListener('click', event => {
      const open = event.target.closest?.('[data-dialog-open]');
      if (open) openDialog(document.getElementById(open.dataset.dialogOpen), open);
      const close = event.target.closest?.('[data-dialog-close]');
      if (close) closeDialog(close.closest('dialog'));
    });
  }

  /* Shared accessible form helpers */
  function setStatus(form, text, state = '') {
    const status = $('[data-form-status]', form);
    if (status) {
      status.textContent = text;
      status.dataset.state = state;
    }
  }
  function formValue(form, key) {
    const value = new FormData(form).get(key);
    return typeof value === 'string' ? value.trim() : '';
  }
  function displayValue(value) { return value || 'Not specified'; }
  function isConfiguredEmail() {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONTACT.email) && !CONTACT.email.includes('[');
  }
  function whatsappUrl(message) {
    return 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(message);
  }
  function emailUrl(subject, message) {
    if (!isConfiguredEmail()) return null;
    return 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
  }
  function openDraft(url) {
    // No automatic sending. The visitor reviews and sends in WhatsApp/email.
    if (!url) return false;
    if (url.startsWith('mailto:')) location.href = url;
    else window.open(url, '_blank', 'noopener,noreferrer');
    return true;
  }
  function localDateString() {
    const date = new Date();
    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
  }

  async function copyDraft(form, message) {
    try {
      await navigator.clipboard.writeText(message);
      setStatus(form, 'Message copied. Paste it into a message to ' + CONTACT.email + ' or WhatsApp and press Send.', 'success');
    } catch {
      const text = document.createElement('textarea');
      text.className = 'manual-draft';
      text.setAttribute('aria-label', 'Message to copy');
      text.readOnly = true;
      text.value = message;
      form.append(text);
      text.focus();
      text.select();
      setStatus(form, 'Select and copy the text below, then email ' + CONTACT.email + '.', 'info');
    }
  }
  function initContactAndReview() {
    for (const form of $$('[data-contact-form], [data-review-form]')) {
      const review = form.hasAttribute('data-review-form');
      if (!review) {
        const params = new URLSearchParams(location.search);
        const service = params.get('service');
        const ref = params.get('example');
        if (Array.from(form.elements.service.options).some(o => o.value === service)) {
          form.elements.service.value = service;
          if (ref && ref.length <= 80 && !/[\r\n]/.test(ref)) {
            const hint = document.createElement('p');
            hint.className = 'form-help';
            hint.textContent = 'Project reference · ' + ref;
            form.elements.message.before(hint);
            form.dataset.reference = ref;
            form.elements.service.addEventListener('change', () => {
              delete form.dataset.reference;
              hint.remove();
            }, { once: true });
          }
        }
      }
      form.addEventListener('submit', event => {
        const method = event.submitter?.value || 'whatsapp';

        event.preventDefault();
        if (!form.reportValidity()) return;
        const name = formValue(form, 'name');
        const email = formValue(form, 'email');
        const message = review
          ? 'Hello Usama, I would like to submit a review.\n\nName: ' + name +
            '\nCompany: ' + displayValue(formValue(form, 'company')) +
            '\nRating: ' + displayValue(formValue(form, 'rating')) +
            '\nReview: ' + formValue(form, 'review')
          : (formValue(form,'service') === 'Hiring enquiry' ? 'Hello Usama, I would like to discuss a role.' : 'Hello Usama, I would like to discuss a project.') + '\n\nName: ' + name +
            '\nEmail: ' + displayValue(email) +
            '\nService: ' + displayValue(formValue(form, 'service')) +
            (form.dataset.reference ? '\nProject reference: ' + form.dataset.reference : '') +
            '\n\nMessage:\n' + formValue(form, 'message');
        if (method === 'copy') return copyDraft(form, message);
        const url = method === 'email'
          ? emailUrl(review ? 'Portfolio review' : 'Project enquiry', message)
          : whatsappUrl(message);
        if (!url) {
          setStatus(form, 'Email is not configured yet. Please use WhatsApp.', 'error');
          return;
        }
        openDraft(url);
        setStatus(form, 'Your draft is ready. Please review and send it in your messaging app. Nothing has been sent or published automatically.', 'success');
      });
    }
    if (!isConfiguredEmail()) {
      $$('[data-email-action]').forEach(element => {
        if (element instanceof HTMLButtonElement) element.disabled = true;
        else element.setAttribute('aria-disabled', 'true');
      });
    }
  }

  /* Schedule wizard:
     <form data-wizard> sections [data-step] and buttons [data-next],
     [data-prev]. Summary uses [data-summary]. Final named submit buttons
     use value="whatsapp" or value="email".
     Fields: service, details, budget, timeline, date, time, timezone,
     name, email, company. Date and time are preferences, not reservations. */
  function initWizards() {
    for (const form of $$('form[data-wizard]')) {
      const params = new URLSearchParams(location.search);
      const requested = params.get('service');
      const plan = params.get('plan');
      const choice = $$('input[name=service]',form).find(radio=>radio.value === requested);
      if (choice) choice.checked = true;
      const selectedPlan = () => choice?.checked && ['Starter','Growth','Premium'].includes(plan) ? plan : '';
      const scope = document.createElement('p');
      scope.className = 'form-help';
      form.elements.details.before(scope);
      const steps = $$('[data-step]', form);
      if (!steps.length) continue;
      form.noValidate = true;
      let index = 0;
      const progress = $('[data-wizard-progress]', form);
      const counter = $('[data-step-count]', form);
      const title = $('[data-step-title]', form);
      const summary = $('[data-summary]', form);
      const date = $('[name="date"]', form);
      const timezone = $('[name="timezone"]', form);

      if (timezone && !timezone.value) {
        try {
          const guess = Intl.DateTimeFormat().resolvedOptions().timeZone;
          if (timezone.tagName === 'SELECT') {
            if (Array.from(timezone.options).some(option => option.value === guess)) timezone.value = guess;
          } else timezone.value = guess || '';
        } catch { /* the visitor can choose a timezone manually */ }
      }

      function fields() {
        return [
          ['Service', formValue(form, 'service')],
          ...(selectedPlan() ? [['Plan', selectedPlan()]] : []),
          ['Project details', formValue(form, 'details')],
          ['Budget range (USD)', formValue(form, 'budget')],
          ['Timeline', formValue(form, 'timeline')],
          ['Preferred date', formValue(form, 'date')],
          ['Preferred time', formValue(form, 'time')],
          ['Time zone', formValue(form, 'timezone')],
          ['Name', formValue(form, 'name')],
          ['Email', formValue(form, 'email')],
          ['Company', formValue(form, 'company')]
        ];
      }

      function updateSummary() {
        if (!summary) return;
        const list = document.createElement('dl');
        list.className = 'summary-list';
        for (const [key, value] of fields()) {
          const row = document.createElement('div');
          const dt = document.createElement('dt');
          const dd = document.createElement('dd');
          dt.textContent = key;
          dd.textContent = displayValue(value);
          row.append(dt, dd);
          list.append(row);
        }
        summary.replaceChildren(list);
      }

      function showStep(next, focus = true) {
        index = clamp(next, 0, steps.length - 1);
        scope.textContent = [formValue(form,'service'), selectedPlan()].filter(Boolean).join(' · ');
        form.querySelector('.manual-draft')?.remove();
        steps.forEach((step, i) => {
          step.hidden = i !== index;
          step.classList.toggle('is-active', i === index);
        });
        if (counter) counter.textContent = 'Step ' + (index + 1) + ' of ' + steps.length;
        if (title) title.textContent = steps[index].dataset.stepTitle || '';
        if (progress) {
          progress.style.setProperty('--wizard-progress', (100 * (index + 1) / steps.length) + '%');
          progress.setAttribute('aria-valuenow', String(index + 1));
          progress.setAttribute('aria-valuemin', '0');
          progress.setAttribute('aria-valuemax', String(steps.length));
        }
        $$('[data-prev]', form).forEach(button => button.hidden = index === 0);
        $$('[data-next]', form).forEach(button => button.hidden = index === steps.length - 1);
        $$('[data-wizard-submit]', form).forEach(button => button.hidden = index !== steps.length - 1);
        updateSummary();
        setStatus(form, '');
        if (focus) {
          const heading = $('h2, h3, legend', steps[index]);
          form.scrollIntoView({block:'start',behavior:motion.matches?'instant':'smooth'});
          if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
        }
      }

      const validateTime = () => {
        const time = form.elements.time;
        time.setCustomValidity('');
        timezone.setCustomValidity('');
        if(!timezone.value)return;
        try {
          const parts = new Intl.DateTimeFormat('en-CA',{timeZone:timezone.value.trim(),year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());
          const p=Object.fromEntries(parts.map(part=>[part.type,part.value]));
          date.min = p.year+'-'+p.month+'-'+p.day;
          if(date.value===date.min && time.value && time.value<=p.hour+':'+p.minute) time.setCustomValidity('Please choose a future time in this time zone.');
        } catch { timezone.setCustomValidity('Select a time zone from the list or enter a city zone such as Europe/London.'); }
      };
      validateTime();
      form.addEventListener('input',validateTime);
      function validateStep(step) {
        validateTime();
        const inputs = $$('input, select, textarea', step).filter(input => !input.disabled && input.willValidate);
        for (const input of inputs) {
          // Browsers validate required fields, radio groups, emails and date minimums.
          if (!input.checkValidity()) {
            input.setAttribute('aria-invalid', 'true');
            input.reportValidity();
            return false;
          }
          input.removeAttribute('aria-invalid');
        }
        return true;
      }

      form.addEventListener('input', event => {
        if (event.target.willValidate && event.target.validity.valid) event.target.removeAttribute('aria-invalid');
        updateSummary();
      });
      form.addEventListener('click', event => {
        const next = event.target.closest('[data-next]');
        const prev = event.target.closest('[data-prev]');
        if (next && validateStep(steps[index])) showStep(index + 1);
        if (prev) showStep(index - 1);
      });
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (index !== steps.length - 1) {
          if (validateStep(steps[index])) showStep(index + 1);
          return;
        }
        validateTime();
        for (let i = 0; i < steps.length; i++) {
          const invalid = $$('input, select, textarea', steps[i])
            .some(input => !input.disabled && input.willValidate && !input.checkValidity());
          if (invalid) { showStep(i, false); validateStep(steps[i]); return; }
        }
        const message = 'Hello Usama, I would like to schedule a project discussion.\n\n' +
          fields().map(([key, value]) => key + ': ' + displayValue(value)).join('\n') +
          '\n\nPlease confirm whether the preferred time is available.';
        const method = event.submitter?.value || 'whatsapp';
        if (method === 'copy') return copyDraft(form, message);
        const url = method === 'email' ? emailUrl('Schedule a project discussion', message) : whatsappUrl(message);
        if (!url) {
          setStatus(form, 'Email is not configured. Please use WhatsApp.', 'error');
          return;
        }
        openDraft(url);
        setStatus(form, 'Your project enquiry is ready to send. The requested time is not booked until Usama confirms it.', 'success');
      });
      form.addEventListener("portfolio:wizard-reset", () => showStep(0, false));
      showStep(choice ? 1 : 0, false);
    }
  }

  function initFooter() {
    $$('[data-year]').forEach(element => element.textContent = String(new Date().getFullYear()));
  }

  function init() {
    initTheme();
    initNavigation();
    if (document.querySelector('[data-view=home]')) initLoader();
    initPageTransitions();
    initScrollProgress();
    initReveal();
    initTyping();
    initPointerEffects();
    initTabs();
    initFilters();
    initDialogs();
    for (const form of $$('[data-contact-form], [data-review-form], [data-wizard]')) {
      const clear = () => { form.querySelector('.manual-draft')?.remove(); setStatus(form, ''); };
      form.addEventListener('input', clear);
      form.addEventListener('submit', clear);
    }
    initContactAndReview();
    initWizards();
    initFooter();
  }

  // Shared dialog and contact utilities.
  window.UsamaPortfolio = Object.freeze({
    contact: CONTACT,
    initTabs,
    initFilters,
    openDialog,
    closeDialog,
    whatsappUrl,
    emailUrl
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

document.querySelectorAll('input[required],textarea[required]').forEach(field=>{
  if(!['text','textarea'].includes(field.type))return;
  if(field.name==='timezone')return;
  field.addEventListener('input',()=>{
    field.setCustomValidity(field.value.trim().length<Math.max(1,field.minLength) ? 'Please enter at least '+Math.max(1,field.minLength)+' non-space characters.':'');
  });
});
