// SensorLab theme: Plum (default), Paper, Slate. Choice localStorage mein yaad rehti hai aur sab pages par lagti hai.
// Yeh script <head> mein sabse pehle load hota hai taaki pehle paint se pehle theme lag jaye (flash na ho).
(function (root) {
  'use strict';

  const KEY = 'sensorlab_theme';
  const THEMES = Object.freeze(['plum', 'paper', 'slate']);
  const LABELS = Object.freeze({ plum: 'Plum', paper: 'Paper', slate: 'Slate' });
  const DEFAULT = 'plum';

  // Anjaan ya kharab naam par default (kabhi anjaan CSS attribute nahi lagta)
  const normalize = (name) => (THEMES.includes(name) ? name : DEFAULT);

  const api = { THEMES, LABELS, DEFAULT, normalize };

  if (typeof document !== 'undefined') {
    const read = () => { try { return normalize(localStorage.getItem(KEY)); } catch (e) { return DEFAULT; } };
    api.get = () => normalize(document.documentElement.dataset.theme);
    api.set = (name) => {
      const next = normalize(name);
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem(KEY, next); } catch (e) { /* private mode: sirf is session mein */ }
      window.dispatchEvent(new CustomEvent('sensorlab-theme', { detail: { name: next } }));
    };
    document.documentElement.dataset.theme = read();
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SensorLabTheme = api;
})(typeof window !== 'undefined' ? window : globalThis);
