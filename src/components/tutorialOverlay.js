// Post-onboarding tutorial: one pencil-style annotation at a time on a steady dark overlay.
// Tap anywhere to advance; dots show progress; Skip (top right) is offered only on the first step.
// Every arrow is anchored to the live element it explains.

const STORAGE_KEY = 'hsh_tutorial_shown';

export class TutorialOverlay {
  constructor({ force = false, onDone = null } = {}) {
    this.force = force;
    this.onDone = onDone;
    this.overlay = null;
    this.index = 0;
  }

  get steps() {
    return [
      { id: 'swipe', anchor: '.swap-card.card-pos-0 .card-media', draw: (r, a) => this.swipeStep(r, a) },
      { id: 'scroll', anchor: '.swap-card.card-pos-0 .card-details', draw: (r, a) => this.pointAt(r, a, 'Scroll down to read the whole home, and check which of your requirements it meets', { side: 'center-down' }) },
      { id: 'info', anchor: '.swap-card.card-pos-0 .card-info-btn', draw: (r, a) => this.pointAt(r, a, 'Tap i to see why this home matched. Green means Home-Swap-Home verified', { side: 'below-left' }) },
      { id: 'undo', anchor: '#deck-undo-btn', draw: (r, a) => this.pointAt(r, a, 'Swiped by mistake? Undo brings the card back', { side: 'below-right' }) },
      { id: 'super', anchor: '#deck-super-btn', draw: (r, a) => this.pointAt(r, a, 'Super Swap tells them you are really keen', { side: 'below-left' }) },
      { id: 'matches', anchor: '.nav-item[data-tab="chats"]', draw: (r, a) => this.pointAt(r, a, 'Your mutual matches and chats', { side: 'above' }) },
      { id: 'profile', anchor: '.nav-item[data-tab="my-profile"]', draw: (r, a) => this.pointAt(r, a, 'Your home, requirements, verification and services', { side: 'above' }) }
    ];
  }

  show() {
    if (!this.force) {
      try {
        if (sessionStorage.getItem(STORAGE_KEY)) return;
      } catch { /* storage unavailable: show it */ }
    }
    if (!document.querySelector('#tutorial-font-link')) {
      const fontLink = document.createElement('link');
      fontLink.id = 'tutorial-font-link';
      fontLink.rel = 'stylesheet';
      fontLink.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&display=swap';
      document.head.appendChild(fontLink);
    }

    this.overlay = document.createElement('div');
    this.overlay.className = 'tutorial-overlay';
    this.overlay.setAttribute('role', 'dialog');
    this.overlay.setAttribute('aria-label', 'How Home-Swap-Home works');
    this.overlay.innerHTML = `
      <div class="tutorial-annotations"></div>
      <button type="button" class="tutorial-skip">Skip</button>
      <div class="tutorial-footer">
        <div class="tutorial-dots" aria-hidden="true"></div>
        <div class="tutorial-hint">Tap anywhere to continue</div>
      </div>
    `;
    document.body.appendChild(this.overlay);

    this.overlay.querySelector('.tutorial-skip').addEventListener('click', (e) => {
      e.stopPropagation();
      this.finish();
    });
    this.overlay.addEventListener('click', () => this.next());
    this.onResize = () => this.draw();
    window.addEventListener('resize', this.onResize);

    this.index = this.firstAvailable(0);
    this.draw();
  }

  firstAvailable(from) {
    const steps = this.steps;
    for (let i = from; i < steps.length; i++) {
      if (this.rectFor(steps[i].anchor)) return i;
    }
    return steps.length;
  }

  next() {
    // Skip is only offered before the user starts stepping through
    const skip = this.overlay.querySelector('.tutorial-skip');
    if (skip) skip.remove();
    this.index = this.firstAvailable(this.index + 1);
    if (this.index >= this.steps.length) this.finish();
    else this.draw();
  }

  finish() {
    try {
      sessionStorage.setItem(STORAGE_KEY, 'true');
    } catch { /* ignore */ }
    window.removeEventListener('resize', this.onResize);
    if (this.overlay) {
      this.overlay.classList.add('closing');
      const el = this.overlay;
      setTimeout(() => el.remove(), 250);
      this.overlay = null;
    }
    if (this.onDone) this.onDone();
  }

  rectFor(selector) {
    const el = document.querySelector(selector);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const visible = r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight;
    return visible ? r : null;
  }

  draw() {
    if (!this.overlay || this.index >= this.steps.length) return;
    const steps = this.steps;
    const step = steps[this.index];
    const rect = this.rectFor(step.anchor);
    if (!rect) {
      this.next();
      return;
    }
    const acc = { paths: [], labels: [] };
    step.draw(rect, acc);

    const available = steps.filter(s => this.rectFor(s.anchor));
    const position = available.indexOf(step) + 1;
    const isLast = this.firstAvailable(this.index + 1) >= steps.length;
    this.overlay.querySelector('.tutorial-dots').innerHTML = available.map((_, i) => `<span class="${i + 1 === position ? 'active' : ''}"></span>`).join('');
    this.overlay.querySelector('.tutorial-hint').textContent = isLast ? 'Tap anywhere to start swapping' : 'Tap anywhere to continue';

    const w = window.innerWidth;
    const h = window.innerHeight;
    this.overlay.querySelector('.tutorial-annotations').innerHTML = `
      <div class="tutorial-spotlight" style="left:${rect.left - 6}px; top:${rect.top - 6}px; width:${rect.width + 12}px; height:${rect.height + 12}px;"></div>
      <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" class="tutorial-svg" aria-hidden="true">
        <defs>
          <filter id="pencilSketch" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" result="noise" seed="3"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
        </defs>
        ${acc.paths.join('')}
      </svg>
      ${acc.labels.join('')}
    `;
  }

  pencil(acc, d, color = 'rgba(255,255,255,0.9)', delay = 0) {
    acc.paths.push(`<path class="tutorial-arrow" d="${d}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" filter="url(#pencilSketch)" style="animation-delay:${delay}s"/>`);
  }

  label(acc, html, x, y, { align = 'center', color = '#ffffff', size = 24, rotate = 0 } = {}) {
    // Keep every caption inside the screen: width is limited by the space on its anchored side
    const vw = window.innerWidth;
    const gutter = 20;
    const left = Math.max(gutter, Math.min(vw - gutter, x));
    const room = align === 'right' ? left - gutter : align === 'left' ? vw - gutter - left : 2 * Math.min(left - gutter, vw - gutter - left);
    const maxW = Math.max(140, Math.min(300, room));
    const shift = align === 'center' ? '-50%' : align === 'right' ? '-100%' : '0';
    const cx = align === 'center' ? Math.max(gutter + maxW / 2, Math.min(vw - gutter - maxW / 2, left)) : left;
    acc.labels.push(`<div class="tutorial-label" style="left:${Math.round(cx)}px; top:${Math.round(y)}px; max-width:${maxW}px; transform:translate(${shift}, 0) rotate(${rotate}deg); text-align:${align}; color:${color}; font-size:${size}px;">${html}</div>`);
  }

  swipeStep(r, acc) {
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height * 0.55;
    const reach = Math.min(r.width * 0.38, 140);
    const rx = cx + reach;
    const lx = cx - reach;
    this.pencil(acc, `M ${cx} ${cy} Q ${cx + reach / 2} ${cy - 26} ${rx} ${cy}`, 'rgba(134,239,172,0.95)');
    this.pencil(acc, `M ${rx - 18} ${cy - 14} L ${rx} ${cy} L ${rx - 20} ${cy + 10}`, 'rgba(134,239,172,0.95)', 0.2);
    this.pencil(acc, `M ${cx} ${cy} Q ${cx - reach / 2} ${cy - 26} ${lx} ${cy}`, 'rgba(252,165,165,0.95)', 0.3);
    this.pencil(acc, `M ${lx + 18} ${cy - 14} L ${lx} ${cy} L ${lx + 20} ${cy + 10}`, 'rgba(252,165,165,0.95)', 0.5);
    this.label(acc, 'Swipe right<br/>to swap', rx, cy - 84, { align: 'right', color: '#86efac', size: 26, rotate: 3 });
    this.label(acc, 'Swipe left<br/>to pass', lx, cy - 84, { align: 'left', color: '#fca5a5', size: 26, rotate: -3 });
  }

  /**
   * Curved arrow to the element plus a caption. side: above | below-left | below-right | center-down
   */
  pointAt(r, acc, text, { side = 'above' } = {}) {
    const x = r.left + r.width / 2;
    if (side === 'above') {
      const tipY = r.top - 6;
      const startY = tipY - 70;
      this.pencil(acc, `M ${x - 14} ${startY} Q ${x + 10} ${(startY + tipY) / 2} ${x} ${tipY}`);
      this.pencil(acc, `M ${x - 10} ${tipY - 14} L ${x} ${tipY} L ${x + 9} ${tipY - 13}`, undefined, 0.2);
      this.label(acc, text, x, startY - 70, { size: 22 });
    } else if (side === 'center-down') {
      const topY = r.top + 40;
      this.pencil(acc, `M ${x} ${topY} Q ${x + 12} ${topY + 60} ${x} ${topY + 120}`);
      this.pencil(acc, `M ${x - 10} ${topY + 106} L ${x} ${topY + 120} L ${x + 10} ${topY + 106}`, undefined, 0.2);
      this.label(acc, text, x, topY + 132, { size: 22 });
    } else {
      const toLeft = side === 'below-left';
      const tipX = toLeft ? r.left - 4 : r.right + 4;
      const tipY = r.bottom + 4;
      const startX = toLeft ? tipX - 50 : tipX + 50;
      const startY = tipY + 70;
      this.pencil(acc, `M ${startX} ${startY} Q ${(startX + tipX) / 2 + (toLeft ? -10 : 10)} ${tipY + 10} ${tipX} ${tipY}`);
      this.pencil(acc, `M ${tipX + (toLeft ? -2 : 2)} ${tipY + 16} L ${tipX} ${tipY} L ${tipX + (toLeft ? -15 : 15)} ${tipY + 4}`, undefined, 0.2);
      this.label(acc, text, startX, startY + 8, { align: toLeft ? 'right' : 'left', size: 22 });
    }
  }
}
