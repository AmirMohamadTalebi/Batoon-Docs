/* Reference examples: enhanced only on selected docs pages, no live execution. */
(() => {
  function setup() {
    const marker = document.querySelector('[data-command-help-page]');
    const catalog = window.batoonCommandHelp;
    if (!marker || !catalog || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal ||
        document.getElementById('batoon-command-dialog')) return;
    const mode = marker.dataset.commandHelpPage;
    const article = marker.closest('.md-content__inner');
    if (!article) return;
    const dialog = document.createElement('dialog');
    dialog.id = 'batoon-command-dialog';
    dialog.className = 'batoon-command-dialog';
    dialog.dir = 'rtl';
    dialog.setAttribute('aria-labelledby', 'batoon-command-title');
    const heading = document.createElement('h2');
    heading.id = 'batoon-command-title';
    const close = document.createElement('button');
    close.type = 'button'; close.className = 'batoon-command-close';
    close.textContent = 'بستن ×'; close.autofocus = true;
    const description = document.createElement('p');
    const pre = document.createElement('pre');
    pre.dir = 'ltr'; const code = document.createElement('code');
    pre.append(code);
    const note = document.createElement('p');
    note.className = 'batoon-command-note';
    note.textContent = 'نمونهٔ آموزشی؛ مقدارهای پروژه را جایگزین کنید. تغییرات نیازمند مجوزند.';
    dialog.append(close, heading, description, pre, note);
    document.body.append(dialog);
    let opener;
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => { if (opener?.isConnected) opener.focus({preventScroll:true}); opener = null; });
    function button(container, title, explanation, example) {
      const control = document.createElement('button');
      control.type = 'button';
      control.className = 'batoon-command-help';
      control.textContent = '؟';
      control.title = 'نمونه و توضیح';
      control.setAttribute('aria-haspopup', 'dialog');
      control.setAttribute('aria-label', 'نمونه و توضیح: ' + title);
      control.addEventListener('click', () => {
        if (dialog.open) return;
        opener = control;
        heading.textContent = title;
        heading.dir = /[\u0600-\u06ff]/.test(title) ? 'rtl' : 'ltr';
        description.textContent = explanation;
        code.textContent = example;
        dialog.showModal();
        close.focus();
      });
      container.append(control);
    }
    function entry(value) {
      const s = value.trim();
      const m = s.match(/\b(\w+(?:\.\w+)*)\s*(?:\(|$)/);
      if (!m) return null;
      const path = m[1];
      const key = path.split('.').pop();
      const qualified = path.replace(/^bt\./,'').replace(/^Router\./,'router.');
      const lookup = name => Object.hasOwn(catalog, name) ? catalog[name] : null;
      // Do not confuse a model property with a same-named filter or method.
      if (!s.includes('(') && path.includes('.')) return lookup(qualified);
      return lookup(qualified) || lookup(key);
    }
    function concise(value) {
      const clean = value.trim().replace(/\s+/g,' ');
      const match = clean.match(/^.{1,190}?[.!؟](?:\s|$)/u);
      return match ? match[0].trim() : clean.length <= 190 ? clean : '';
    }
    article.querySelectorAll('table tbody tr').forEach(row => {
      const cells = row.querySelectorAll(':scope > td');
      if (cells.length < 2) return;
      const title = cells[0].textContent.trim();
      if (mode === 'glance') {
        // This page already contains short, curated fragments. Keep the row's
        // actual syntax, don't transform it into invented executable code.
        const examples = Array.from(cells[1].querySelectorAll('code'))
          .map(c => c.textContent.trim()).filter(Boolean);
        if (!examples.length) return;
        const description = cells[1].cloneNode(true);
        description.querySelectorAll('code, a').forEach(el => el.remove());
        const detail = concise(description.textContent.replace(/^[\s؛،.]+/, ''));
        button(cells[0], title, detail && detail.length > 12 ? title + '؛ ' + detail : title, examples.slice(0,4).join('\n'));
        return;
      }
      if (mode === 'bot') {
        const syntax = cells[1].querySelector('code');
        if (!syntax) return;
        const found = catalog[title] || entry(syntax.textContent);
        if (found) button(cells[0], title === '—' ? syntax.textContent.split('(')[0] : title, found[0], found[1]);
        return;
      }
      // Reference and coverage may group many operations per row. Attach
      // controls only to an operation with a verified usage example.
      const source = mode === 'reference' ? cells[0] : cells[1];
      source.querySelectorAll('code').forEach(element => {
        const found = entry(element.textContent);
        if (!found) return;
        const span = document.createElement('span');
        span.className = 'batoon-command-inline';
        element.after(span);
        button(span, element.textContent.trim(), found[0], found[1]);
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup, {once:true});
  else setup();
})();
