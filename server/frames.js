// SensorLab Frame Builders
// Host "system" telemetry frame ek jagah banta hai taaki hub (server/index.js) aur remote agent (server/agent.js)
// bilkul same format bhejein. Missing value kabhi 0 se nahi bhari jaati (Prime Directive P1/P2).

const traceKit = require('./trace_kit.js');

// telemetry = probes.getLaptopTelemetry() ka output. Frame: values = [cpu%, ram%] (+ battery% agar battery hai).
// CPU ya RAM abhi available nahi (startup ke pehle 300ms) toh null return hota hai aur caller frame skip karta hai.
function buildSystemFrame(source, telemetry) {
  if (!telemetry || telemetry.cpuPercent === null || telemetry.cpuPercent === undefined) return null;
  if (telemetry.ramPercent === null || telemetry.ramPercent === undefined) return null;
  const values = [telemetry.cpuPercent, telemetry.ramPercent];
  const battery = telemetry.battery ? telemetry.battery.percent : null;
  if (battery !== null && battery !== undefined) {
    values.push(battery); // desktop PC (battery nahi) pe sirf [cpu, ram] jaata hai
  }
  return {
    source,
    sensor: 'system',
    values,
    time: telemetry.time,
    trace_id: traceKit.generateTraceId()
  };
}

module.exports = { buildSystemFrame };
