// Sirf Android app ke andar chalta hai (app ka hub ise dashboard ke page mein jodta hai). Dashboard PC wala hi hai;
// sirf woh cheezein chhupti hain jo phone par hoti hi nahi.
(function () {
  'use strict';
  window.SensorLabInApp = true;
  document.body.classList.add('in-app');
  const style = document.createElement('style');
  style.textContent = `
    body.in-app .status-pill, body.in-app #item-laptop, body.in-app a[href="/viewer"], body.in-app #btnWebcamToggle, body.in-app #btnMicToggle,
    body.in-app #btnCatalogExplore { display: none !important; }
    body.in-app:not(.sim-on) #item-sim { display: flex !important; }
    body.in-app:not(.sim-on) [role="tab"][data-tab="simulate"] { display: flex !important; }
    body.in-app[data-tab="simulate"] .sim-dock { display: flex !important; }
    @media (min-width: 901px) { body.in-app:not(.sim-on) .sim-dock { display: flex !important; } }`;
  document.head.appendChild(style);
  // Play dabate hi 3D board simulation ko follow kare, Pause par wapas phone ko (sim-panel.js ka listener pehle chalta hai)
  document.getElementById('simPlayBtn').addEventListener('click', () => window.selectSensorNode(window.SensorLabSim.state.running ? 'sim' : 'phone'));
})();
