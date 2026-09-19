// Soft-keyboard handling for phones.
// When the keyboard opens the WebView shrinks; we flag <html class="keyboard-open"> so layouts
// can compact themselves, and scroll the focused field into the visible area.

export function installKeyboardAvoidance() {
  const vv = window.visualViewport;
  let fullHeight = vv ? vv.height : window.innerHeight;

  const update = () => {
    const h = vv ? vv.height : window.innerHeight;
    // Orientation changes or first layout can grow the viewport; track the largest seen
    if (h > fullHeight) fullHeight = h;
    const open = h < fullHeight * 0.78;
    document.documentElement.classList.toggle('keyboard-open', open);
    if (open) revealFocused();
  };

  const revealFocused = () => {
    const el = document.activeElement;
    if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) {
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  };

  (vv || window).addEventListener('resize', update);
  window.addEventListener('orientationchange', () => {
    fullHeight = 0;
    setTimeout(update, 300);
  });
  document.addEventListener('focusin', () => setTimeout(revealFocused, 350));
}
