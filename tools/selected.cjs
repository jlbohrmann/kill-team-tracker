/* Runs in the page (test-ui.cjs, test-stuck.cjs): selected buttons that look like the others. A button with the class on or sel must look different
   without that class, or say so in its text (✓). Returns [[element, description]]. */
module.exports = function unmarked(root) {
  const P = ['backgroundColor', 'color', 'borderTopColor', 'borderTopWidth', 'outlineStyle', 'outlineColor', 'fontWeight', 'boxShadow', 'textDecorationLine', 'opacity'],
    look = e => {
      const s = getComputedStyle(e);
      return P.map(k => s[k]).join('|');
    };
  return [...root.querySelectorAll('button.on,button.sel')]
    .filter(e => e.offsetParent && !/[✓✔]/.test(e.textContent))
    .filter(e => {
      const c = e.className,
        t = e.style.transition;
      e.style.transition = 'none';
      const a = look(e);
      e.classList.remove('on', 'sel');
      const b = look(e);
      e.className = c;
      e.style.transition = t;
      if (!e.getAttribute('style')) e.removeAttribute('style');
      return a === b;
    })
    .map(e => [e, `${e.dataset.a || e.dataset.kz || ''} in .${(e.parentElement.className || e.parentElement.tagName).trim().replace(/\s+/g, '.')}: ${e.textContent.replace(/\s+/g, ' ').trim().slice(0, 40)}`]);
};
