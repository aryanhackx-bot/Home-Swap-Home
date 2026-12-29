// Floating Minimizable Live Console Window
// Captures and streams raw UI interactions, DB mutations, NLP processing, and ML model outputs
import { apiFetch } from '../config/apiClient.js';

export class LiveConsole {
  constructor() {
    this.logs = [];
    this.isMinimized = true;
    this.activeFilter = 'ALL';
    this.containerEl = document.createElement('div');
    this.containerEl.className = 'live-console-container';
    this.containerEl.id = 'live-console-root';

    document.body.appendChild(this.containerEl);
    this.render();

    // Initial boot log
    this.log('ML', 'BilateralRanker', 'Model loaded: BilateralSwapRanker-v2 (7 features)', {
      weights: { cityInverse: 0.35, rentParity: 0.25, vibe: 0.20, furniture: 0.20 }
    });
    this.log('DB', 'SQLite3', 'Connection pool active (database.sqlite) [WAL mode]', { status: 'READY' });

    // Start auto-sync with backend event stream
    this.seenBackendEventIds = new Set();
    this.startBackendPoller();
  }

  async startBackendPoller() {
    const fetchEvents = async () => {
      try {
        const res = await apiFetch('/api/events?limit=25');
        // The event log is admin-only: stop asking when this user is not an admin
        if (res.status === 401 || res.status === 503) clearInterval(timer);
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.events)) {
            let hasNew = false;
            // Iterate in chronological order
            data.events.slice().reverse().forEach(evt => {
              if (!this.seenBackendEventIds.has(evt.id)) {
                this.seenBackendEventIds.add(evt.id);
                let payload = null;
                try { payload = JSON.parse(evt.payload_json); } catch(e) {}
                
                // Map event_type to type tag
                let tag = 'DB';
                if (evt.event_type.includes('ui')) tag = 'UI';
                else if (evt.event_type.includes('ml')) tag = 'ML';
                else if (evt.event_type.includes('nlp')) tag = 'NLP';

                const timeStr = evt.timestamp ? evt.timestamp.split(' ')[1] || evt.timestamp : 'now';
                this.logs.unshift({
                  id: 'be-' + evt.id,
                  type: tag,
                  source: evt.source,
                  message: `${evt.event_type.toUpperCase()}: ${payload?.action || payload?.status || payload?.message || 'Activity'}`,
                  payload,
                  time: timeStr
                });
                hasNew = true;
              }
            });
            if (hasNew) {
              if (this.logs.length > 250) this.logs.length = 250;
              this.render();
            }
          }
        }
      } catch (e) {
        // Backend offline or unreachable, local logs work uninterrupted
      }
    };

    fetchEvents();
    const timer = setInterval(fetchEvents, 2500);
  }

  log(type, source, message, payload = null) {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(now.getMilliseconds()).padStart(3, '0')}`;

    const entry = {
      id: Date.now() + Math.random(),
      type: type.toUpperCase(), // 'UI', 'ML', 'NLP', 'DB'
      source,
      message,
      payload,
      time: timeStr
    };

    this.logs.unshift(entry);
    if (this.logs.length > 250) this.logs.pop();

    this.render();
  }

  toggleMinimize() {
    this.isMinimized = !this.isMinimized;
    this.render();
  }

  clear() {
    this.logs = [];
    this.render();
  }

  setFilter(filter) {
    this.activeFilter = filter;
    this.render();
  }

  render() {
    if (this.isMinimized) {
      this.containerEl.innerHTML = `
        <div class="console-minimized-pill" id="console-min-pill" title="Click to expand Live DB & ML Telemetry Console">
          <div class="live-pulse-dot"></div>
          <span> Live Console (${this.logs.length} events)</span>
        </div>
      `;

      const pill = this.containerEl.querySelector('#console-min-pill');
      if (pill) pill.addEventListener('click', () => this.toggleMinimize());
      return;
    }

    const filteredLogs = this.activeFilter === 'ALL' 
      ? this.logs 
      : this.logs.filter(l => l.type === this.activeFilter);

    this.containerEl.innerHTML = `
      <div class="console-expanded-window">
        <!-- Terminal Header -->
        <div class="console-header">
          <div class="console-title-group">
            <div class="live-pulse-dot"></div>
            <span>Home-Swap-Home Telemetry Console</span>
          </div>

          <div class="console-window-controls">
            <button class="console-ctrl-btn" id="console-clear-btn" title="Clear logs">⊘ Clear</button>
            <button class="console-ctrl-btn" id="console-minimize-btn" title="Minimize">_ Minimize</button>
          </div>
        </div>

        <!-- Filter Tags Bar -->
        <div class="console-filter-bar">
          <span class="console-filter-tag ${this.activeFilter === 'ALL' ? 'active' : ''}" data-filter="ALL">ALL (${this.logs.length})</span>
          <span class="console-filter-tag ${this.activeFilter === 'UI' ? 'active' : ''}" data-filter="UI">UI</span>
          <span class="console-filter-tag ${this.activeFilter === 'ML' ? 'active' : ''}" data-filter="ML">ML</span>
          <span class="console-filter-tag ${this.activeFilter === 'NLP' ? 'active' : ''}" data-filter="NLP">NLP</span>
          <span class="console-filter-tag ${this.activeFilter === 'DB' ? 'active' : ''}" data-filter="DB">DB</span>
        </div>

        <!-- Terminal Logs Stream -->
        <div class="console-output-body" id="console-output-stream">
          ${filteredLogs.map(l => `
            <div class="console-log-row">
              <span class="log-time">${l.time}</span>
              <span class="log-tag ${l.type.toLowerCase()}">${l.type}</span>
              <div class="log-content">
                <strong style="color:#94a3b8;">[${l.source}]</strong> ${l.message}
                ${l.payload ? `<div style="color:#64748b; font-size:10px; margin-top:2px; font-family:monospace;">${JSON.stringify(l.payload)}</div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    // Attach events
    const minBtn = this.containerEl.querySelector('#console-minimize-btn');
    const clearBtn = this.containerEl.querySelector('#console-clear-btn');
    const tags = this.containerEl.querySelectorAll('.console-filter-tag');

    if (minBtn) minBtn.addEventListener('click', () => this.toggleMinimize());
    if (clearBtn) clearBtn.addEventListener('click', () => this.clear());

    tags.forEach(t => {
      t.addEventListener('click', () => {
        this.setFilter(t.dataset.filter);
      });
    });
  }
}
