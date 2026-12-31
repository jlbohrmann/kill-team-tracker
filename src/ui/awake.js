/* ui/awake: The screen stays on while a game (or the simple score) is running and somebody has tapped within the last 20 minutes; switched off in the Menu.
   iPhone: from iOS 18.4 for the app on the Home Screen; where the browser does not know it, nothing happens */
const WK = 'kt-awake-v1',
  WMIN = 20;
let WLOCK = null,
  WASK = false,
  WTAP = 0,
  WOFF = false;
const wakeWant = () => !WOFF && !document.hidden && Date.now() - WTAP < WMIN * 6e4 && (smOn() || !!(g() && !g().over && S.view === 'game'));
async function wakeSync() {
  if (!navigator.wakeLock || WASK) return;
  const want = wakeWant();
  if (want === !!WLOCK) return;
  WASK = true;
  try {
    if (want) {
      const l = (WLOCK = await navigator.wakeLock.request('screen'));
      l.addEventListener('release', () => WLOCK === l && (WLOCK = null));
    } else {
      const l = WLOCK;
      WLOCK = null;
      await l.release();
    }
  } catch (e) {
    WLOCK = null; // refused, for example at low battery: the next tap asks again
  }
  WASK = false;
}
document.addEventListener('click', () => {
  WTAP = Date.now();
  setTimeout(wakeSync, 0);
});
document.addEventListener('visibilitychange', wakeSync);
setInterval(wakeSync, 6e4);
{
  const b = $('mn-wake');
  WOFF = ls.get(WK) === 0;
  b.parentElement.hidden = !navigator.wakeLock;
  b.checked = !WOFF;
  b.addEventListener('change', () => {
    WOFF = !b.checked;
    ls.set(WK, WOFF ? 0 : 1);
    wakeSync();
  });
}
