/* ui/main-button: Solid red (class pri) means: this is the next thing to do. A screen has one such button at a time, all others that could be next are only outlined (class alt).
   "Next" if it is possible, otherwise the first button that is waiting. Works by itself for every button with the class pri: after render() and renderTab(), and in kwRun() for whatever else was drawn */
function mainBtn(root) {
  const l = [...root.querySelectorAll('button.pri')].filter(b => !b.disabled && !b.closest('[hidden],details:not([open])')),
    m = l.find(b => b.dataset.a === 'next') || l[0];
  l.forEach(b => b.classList.toggle('alt', b !== m));
}
const mainAll = () => ['left', 'side'].forEach(k => mainBtn($(k)));
['left', 'side'].forEach(k => $(k).addEventListener('toggle', mainAll, true));
