// Pure pricing logic. No DOM access, so it can be tested with `node --test`.
// Mirrors the Calculator sheet: Year 1 = hardware and setup + site-level charges,
// Year 2 onwards = platform subscription per meter + SIM network fees.

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function calculate(input, rates) {
  const directMeters = num(input.directMeters);
  const ctMeters = num(input.ctMeters);
  const gateways = num(input.gateways);
  const simSingle = num(input.simSingle);
  const simMulti = num(input.simMulti);
  const cloudAndTc = num(input.cloudAndTc);
  const allowance = num(input.allowance);

  const totalMeters = directMeters + ctMeters;
  const totalSims = simSingle + simMulti;

  const year1Lines = [
    { key: "directMeter", qty: directMeters, unit: rates.directMeter.price },
    { key: "ctMeter",     qty: ctMeters,     unit: rates.ctMeter.price },
    { key: "gateway",     qty: gateways,     unit: rates.gateway.price },
    { key: "psu12",       qty: gateways,     unit: rates.psu12.price },
    { key: "simSetup",    qty: totalSims,    unit: rates.simSetup.price },
  ].map((l) => ({ ...l, label: rates[l.key].label, amount: l.qty * l.unit }));

  const year2Lines = [
    { key: "platformPerMeter", qty: totalMeters, unit: rates.platformPerMeter.price },
    { key: "simSingleYearly",  qty: simSingle,   unit: rates.simSingleYearly.price },
    { key: "simMultiYearly",   qty: simMulti,    unit: rates.simMultiYearly.price },
  ].map((l) => ({ ...l, label: rates[l.key].label, amount: l.qty * l.unit }));

  const hardwareTotal = year1Lines.reduce((s, l) => s + l.amount, 0);
  const siteTotal = cloudAndTc + allowance;
  const year1Total = hardwareTotal + siteTotal;
  const year2Total = year2Lines.reduce((s, l) => s + l.amount, 0);
  const perMeter = (v) => (totalMeters === 0 ? 0 : v / totalMeters);

  return {
    totalMeters,
    totalSims,
    simsMatchGateways: totalSims === gateways,
    year1Lines,
    year2Lines,
    hardwareTotal,
    hardwarePerMeter: perMeter(hardwareTotal),
    siteTotal,
    year1Total,
    year1PerMeter: perMeter(year1Total),
    year2Total,
    year2PerMeter: perMeter(year2Total),
  };
}

if (typeof module !== "undefined" && module.exports) module.exports = { calculate };
