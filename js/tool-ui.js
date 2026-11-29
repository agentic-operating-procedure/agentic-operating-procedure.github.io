// Shared interaction and status primitives for the AOP browser tools.
import { el } from './shell.js';

export function createToolUI(root, name) {
  const frame = el('section', { class: 'tool-frame', 'aria-label': name });
  const status = el('div', { class: 'tool-status', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' });
  const content = el('div', { class: 'tool-frame-content' });
  frame.append(status, content);
  root.append(frame);

  function setState(kind, message) {
    status.className = `tool-status ${kind ? 'is-' + kind : ''}`;
    status.setAttribute('role', kind === 'error' ? 'alert' : 'status');
    status.setAttribute('aria-live', kind === 'error' ? 'assertive' : 'polite');
    status.textContent = message || '';
    status.hidden = !message;
  }
  setState('loading', `${name}: loading required data…`);

  return {
    content,
    mount(node) { content.append(node); },
    loading(message = `${name}: loading…`) { setState('loading', message); },
    ready(message = `${name}: ready`) { setState('ready', message); },
    empty(message) { setState('empty', message); },
    error(message) { setState('error', message); },
    announce(message) { setState('notice', message); },
    busy(button, busy, idleLabel) {
      if (!button) return;
      if (busy) {
        button.dataset.idleLabel = button.textContent;
        button.disabled = true;
        button.setAttribute('aria-busy', 'true');
        button.textContent = 'Working…';
      } else {
        button.disabled = false;
        button.removeAttribute('aria-busy');
        button.textContent = idleLabel || button.dataset.idleLabel || 'Continue';
      }
    },
  };
}
