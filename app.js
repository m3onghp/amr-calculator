// Wires the form to calculate() and draws the summary and breakdown tables.
(function () {
  const ids = ["directMeters", "ctMeters", "gateways", "simSingle", "simMulti", "cloudAndTc", "allowance"];
  const $ = (id) => document.getElementById(id);
  const rm = (n) => "RM" + Math.round(n).toLocaleString("en-US");
  const int = (n) => Math.round(n).toLocaleString("en-US");

  function readInput() {
    const out = {};
    ids.forEach((id) => (out[id] = $(id).value));
    return out;
  }

  function drawTable(el, lines, total, totalLabel) {
    const rows = lines
      .map((l) => `<tr><td>${l.label}</td><td class="n">${int(l.qty)}</td><td class="n">${int(l.unit)}</td><td class="n">${int(l.amount)}</td></tr>`)
      .join("");
    el.innerHTML =
      "<thead><tr><th>Item</th><th class='n'>Qty</th><th class='n'>Unit price (RM)</th><th class='n'>Amount (RM)</th></tr></thead>" +
      `<tbody>${rows}</tbody>` +
      `<tfoot><tr><td colspan="3">${totalLabel}</td><td class="n">${int(total)}</td></tr></tfoot>`;
  }

  function render() {
    const r = calculate(readInput(), RATES);
    $("totalMeters").textContent = int(r.totalMeters);
    $("totalSims").textContent = int(r.totalSims);

    const check = $("simCheck");
    check.textContent = r.simsMatchGateways ? "One SIM network per gateway" : "Check: SIM networks do not match gateways";
    check.classList.toggle("warn", !r.simsMatchGateways);

    $("year1Total").textContent = rm(r.year1Total);
    $("year1Note").textContent = rm(r.year1PerMeter) + " per meter";
    $("year2Total").textContent = rm(r.year2Total);
    $("year2Note").textContent = rm(r.year2PerMeter) + " per meter";
    $("hardwareTotal").textContent = rm(r.hardwareTotal);
    $("hardwareNote").textContent = int(r.totalMeters) + " shop packages × " + rm(r.hardwarePerMeter);
    $("siteTotal").textContent = rm(r.siteTotal);

    drawTable($("year1Table"), r.year1Lines, r.hardwareTotal, "Hardware and setup total");
    drawTable($("year2Table"), r.year2Lines, r.year2Total, "Annual recurring total");
  }

  ids.forEach((id) => $(id).addEventListener("input", render));
  render();
})();
