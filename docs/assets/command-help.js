/* Reference examples: enhanced only on selected docs pages, no live execution. */
(() => {
  const scriptURL = new URL(document.currentScript.src);
  const dataURL = new URL('command-help-data.js', scriptURL);
  dataURL.search = scriptURL.search;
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
    close.setAttribute('aria-label', 'بستن'); close.autofocus = true;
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
    let pointerOutside = null;
    function outside(event) {
      const rect = dialog.getBoundingClientRect();
      return event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom);
    }
    dialog.addEventListener('pointerdown', event => { pointerOutside = outside(event) ? event.pointerId : null; });
    dialog.addEventListener('pointerup', event => {
      const dismiss = pointerOutside === event.pointerId && outside(event);
      pointerOutside = null;
      if (dismiss) dialog.close();
    });
    dialog.addEventListener('pointercancel', () => { pointerOutside = null; });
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
        heading.dir = mode === 'glance' && /[\u0600-\u06ff]/.test(title) ? 'rtl' : 'ltr';
        description.textContent = explanation;
        code.textContent = example;
        dialog.showModal();
        close.focus();
      });
      container.append(control);
    }
    function lookup(key) {
      return Object.hasOwn(catalog, key) ? catalog[key] : null;
    }
    function entry(value, mode) {
      const s = value.trim().replace(/^\w+\s*=\s*(?=await\s+|\w+\.)/, '');
      const m = s.match(/^(?:await\s+|@)?(\w+(?:\.\w+)*)(?:\s*\(|\s*=|$)/);
      if (!m) return null;
      const path = m[1];
      const normalized = path.replace(/^bt\./,'').replace(/^Bot\./,'bot.')
        .replace(/^Message\./,'message.').replace(/^CallbackQuery\./,'callback.')
        .replace(/^App\./,'app.').replace(/^Router\./,'router.');
      // A few explicitly named methods in compound coverage cells have a known owner.
      if (mode === 'coverage') {
        const owners = {counts:'SQLiteWebhookReceiptStore.counts', get_chat_members_count:'message.get_chat_members_count',
          get_sender_member:'message.get_sender_member', get_chat_info:'message.get_chat_info',
          message_route_for:'app.message_route_for', export_chat_invite_link:'bot.export_chat_invite_link',
          revoke_chat_invite_link:'bot.revoke_chat_invite_link'};
        if (Object.hasOwn(owners, path)) return lookup(owners[path]);
      }
      return lookup(path) || lookup(normalized);
    }
    function descriptionText(element) {
      const copy = element.cloneNode(true);
      copy.querySelectorAll('code, a').forEach(el => el.remove());
      return copy.textContent.trim().replace(/^[\s؛،.]+/, '').replace(/\s+/g,' ');
    }
    article.querySelectorAll('table tbody tr').forEach(row => {
      const cells = row.querySelectorAll(':scope > td');
      if (cells.length < 2) return;
      const title = cells[0].textContent.trim();
      if (mode === 'glance') {
        const fragments = Array.from(cells[1].querySelectorAll('code'))
          .map(c => c.textContent.trim()).filter(Boolean);
        if (!fragments.length) return;
        const entries = [];
        for (const fragment of fragments) {
          const found = entry(fragment, mode);
          if (found && !entries.some(item => item[0] === found[0])) entries.push(found);
        }
        const specific = lookup('glance:' + title);
        if (specific) { button(cells[0], title, specific[0], specific[1]); return; }
        const detail = descriptionText(cells[1]);
        const catalogDetail = entries.slice(0, 2).map(item => item[0]).join('\n');
        const explanation = [catalogDetail, detail].filter(Boolean).join('\n') || cells[1].textContent.trim();
        // Always show the actual row syntax; a generic catalog example can have different effects.
        const example = fragments.slice(0,2).join('\n');
        if (explanation) button(cells[0], title, explanation, example);
        return;
      }
      if (mode === 'bot') {
        const syntax = cells[1].querySelector('code');
        if (title !== '—') {
          const wire = lookup(title);
          if (wire) button(cells[0], title, wire[0], wire[1]);
        }
        const found = syntax && entry(syntax.textContent, mode);
        if (found) button(cells[1], syntax.textContent.split('(')[0], found[0], found[1]);
        return;
      }
      const sources = mode === 'reference' ? [cells[0]] : [cells[1], cells[0]];
      for (const source of sources) source.querySelectorAll('code').forEach(element => {
        const found = entry(element.textContent, mode);
        if (!found) return;
        const span = document.createElement('span');
        span.className = 'batoon-command-inline';
        element.after(span);
        button(span, element.textContent.trim(), found[0], found[1]);
      });
    });
  }
  function loadReferenceCatalog() {
    if (!document.querySelector('[data-command-help-page]')) return;
    if (window.batoonCommandHelp) { setup(); return; }
    const script = document.createElement('script');
    script.src = dataURL.href;
    script.onload = setup;
    document.head.append(script);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', loadReferenceCatalog, {once:true});
  else loadReferenceCatalog();
})();
