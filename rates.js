// Selling prices in RM, exclusive of SST.
// Source: "Price used" column of the Rate Card tab in the AMR & IoT Set Costing Calculator.
// Change a price here and the calculator updates. Nothing else needs editing.
const RATES = {
  gateway:          { code: "AMR-GW",        label: "AMR gateway",                         price: 2308 }, // per gateway
  psu12:            { code: "AMR-PSU-12",    label: "DC power supply 12V",                 price: 55   }, // per gateway
  directMeter:      { code: "AMR-MTR-CETCD", label: "Direct meter (CETC P2000-D)",         price: 1000 }, // per meter
  ctMeter:          { code: "AMR-MTR-CETCT", label: "CT-operated meter (CETC P2000-T)",    price: 1118 }, // per meter
  simSetup:         { code: "AMR-SIM1",      label: "SIM network setup (1st year)",        price: 360  }, // per SIM network, Year 1 only
  platformPerMeter: { code: "AMR-SUB",       label: "Platform subscription (per meter)",   price: 420  }, // per meter, per year
  simSingleYearly:  { code: "AMR-SIMNS",     label: "Single SIM network",                  price: 144  }, // per SIM network, per year
  simMultiYearly:   { code: "AMR-SIMNM",     label: "Multi SIM network",                   price: 396  }, // per SIM network, per year
};

if (typeof module !== "undefined" && module.exports) module.exports = RATES;
