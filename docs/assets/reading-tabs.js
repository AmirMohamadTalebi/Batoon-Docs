/* Accessible reading sections; all content remains readable without JavaScript. */
(() => {
  const selector = '.reading-tabs[data-tab-label]';
  let serial = 0;
  let osChoice = 0;
  try {
    const saved = localStorage.getItem('batoon-docs-os');
    if (saved === '0' || saved === '1') osChoice = Number(saved);
    else if (!/Win/i.test(navigator.platform || '') && /Mac|Linux/i.test(navigator.platform || '')) osChoice = 1;
  } catch (_) {}
  const groups = [];
  let tocQueued = false;
  function refreshToc() {
    tocQueued = false;
    const sidebar = document.querySelector('.md-sidebar--secondary');
    if (!sidebar) return;
    function targetIsInActiveTab(link) {
      try {
        const url = new URL(link.getAttribute('href'), location.href);
        if (!url.hash || url.pathname !== location.pathname) return true;
        const heading = document.getElementById(decodeURIComponent(url.hash.slice(1)));
        return !heading || !heading.closest('.reading-panel[hidden]');
      } catch (_) { return true; }
    }
    sidebar.querySelectorAll('.md-nav__item').forEach(item => {
      const links = Array.from(item.querySelectorAll('a[href]'));
      if (links.length) item.hidden = !links.some(targetIsInActiveTab);
    });
  }
  function queueToc() {
    if (!tocQueued) { tocQueued = true; requestAnimationFrame(refreshToc); }
  }

  function activate(group, index, focus = false) {
    if (index < 0 || index >= group.panels.length) return;
    group.index = index;
    group.panels.forEach((panel, i) => {
      const current = i === index;
      panel.hidden = !current;
      group.buttons[i].setAttribute('aria-selected', String(current));
      group.buttons[i].tabIndex = current ? 0 : -1;
    });
    if (focus) group.buttons[index].focus({preventScroll: true});
    queueToc();
  }

  function choose(group, index, focus = false) {
    if (group.os) {
      osChoice = index;
      try { localStorage.setItem('batoon-docs-os', String(index)); } catch (_) {}
      groups.filter(x => x.os).forEach(x => activate(x, index, focus && x === group));
    } else activate(group, index, focus);
  }

  function revealHash() {
    if (!location.hash) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
    const target = document.getElementById(id);
    if (!target) return;
    let node = target;
    let changed = false;
    while (node) {
      if (node instanceof HTMLDetailsElement && !node.open) {
        node.open = true;
        changed = true;
      }
      if (node.classList?.contains('reading-panel')) {
        const group = groups.find(x => x.panels.includes(node));
        if (group) {
          const index = group.panels.indexOf(node);
          if (group.index !== index) { activate(group, index); changed = true; }
        }
      }
      node = node.parentElement;
    }
    if (changed) requestAnimationFrame(() => target.scrollIntoView({block: 'start'}));
  }

  function setup() {
    document.querySelectorAll(selector).forEach(container => {
      if (container.dataset.tabsReady) return;
      const panels = Array.from(container.children).filter(el => el.classList.contains('reading-panel'));
      if (panels.length < 2) return;
      container.dataset.tabsReady = '1';
      const identity = 'reading-group-' + (++serial);
      const group = {container, panels, buttons: [], index: -1, os: container.dataset.tabLabel === 'سیستم‌عامل'};
      const nav = document.createElement('div');
      nav.className = 'reading-tab-list';
      nav.setAttribute('role','tablist');
      nav.setAttribute('aria-label',container.dataset.tabLabel);
      panels.forEach((panel,i) => {
        const button = document.createElement('button');
        const panelId = identity + '-panel-' + i;
        button.id = identity + '-tab-' + i;
        button.type = 'button';
        button.className = 'reading-tab';
        button.textContent = panel.dataset.tabTitle;
        button.setAttribute('role','tab');
        button.setAttribute('aria-controls',panelId);
        panel.id = panelId;
        panel.setAttribute('role','tabpanel');
        panel.setAttribute('aria-labelledby',button.id);
        button.addEventListener('click',() => choose(group,i));
        button.addEventListener('keydown',event => {
          const rtl = getComputedStyle(nav).direction === 'rtl';
          let next;
          if (event.key === 'Home') next = 0;
          else if (event.key === 'End') next = panels.length - 1;
          else if (event.key === 'ArrowRight') next = (i + (rtl ? -1 : 1) + panels.length) % panels.length;
          else if (event.key === 'ArrowLeft') next = (i + (rtl ? 1 : -1) + panels.length) % panels.length;
          else return;
          event.preventDefault();
          choose(group,next,true);
        });
        nav.append(button);
        group.buttons.push(button);
      });
      container.prepend(nav);
      groups.push(group);
      activate(group, group.os ? osChoice : Number(container.dataset.tabDefault || '0'));
    });
    revealHash();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',setup,{once:true});
  else setup();
  window.addEventListener('hashchange',revealHash);
})();
