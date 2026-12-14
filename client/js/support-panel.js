// SensorLab client module: dashboard par "Support sensors" (PC ke real sensors cube se nikalte chips, live values) aur unka on/off.
// Logic host-support.js mein hai (viewer ke saath shared); yahan sirf dashboard ki wiring hai. camera-controls.js ke baad load hota hai.

// Sensor shop: PC par click karne par khulta hai; sirf chune hue sensors connect hote hain
const shopFetch = { fetchFn: (url, opts) => fetch(url, opts), fetchOptions: (extra) => SensorLabNet.withToken(extra) };
const sensorShop = SensorLabShop.create(Object.assign({ onChange: () => window.SensorLabSupport && window.SensorLabSupport.refresh() }, shopFetch));
window.SensorLabShopUi = sensorShop;

const support = SensorLabHostSupport.createSupportSensors(THREE, {
  cubeMesh: unoBoard.hostCubeMesh,
  onOpenShop: () => sensorShop.open(),
  parent: unoBoard.acc,
  origin: unoBoard.hostCube,
  cable: () => (unoBoard.usb.wires[0] ? unoBoard.usb.wires[0].curve : null),
  isPlugged: () => !!(unoBoard.usb.plugged && window.hardwarePresent && window.hardwarePresent.usbc), // board na ho toh cable par pulse bhi nahi
  fetchFn: (url, opts) => fetch(url, opts),
  fetchOptions: () => SensorLabNet.withToken()
});
window.SensorLabSupport = support;
support.enableClick(renderer.domElement, () => camera);
support.start();

{
  const toggle = document.getElementById('chkSupport');
  toggle.addEventListener('change', () => {
    support.setEnabled(toggle.checked);
    if (toggle.checked) window.setCameraPreset('host'); // ON karne par camera PC cube par jaata hai
  });
}
