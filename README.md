# AMR quote calculator

A small static web calculator for quoting AMR (automated meter reading) packages. It has no dependencies and no build step.

## Inputs

1. Meters: direct meters and CT-operated meters
2. Floors: number of gateways required
3. SIM networks: single (RM144 per year) and multi (RM396 per year)
4. Site-level charges: cloud setup + existing site T&C, and additional deployment allowance

## Output

- **Year 1 estimated selling price** = hardware and setup + site-level charges
- **Year 2 onwards, annual recurring** = platform subscription per meter + SIM network fees
- A line-by-line breakdown for each

### How the numbers are built

| Line | Quantity | Year |
|---|---|---|
| Direct or CT meter | per meter | 1 |
| AMR gateway + 12V PSU | per gateway | 1 |
| SIM network setup | per SIM network | 1 |
| Platform subscription | per meter | 2+ |
| Single or multi SIM network | per SIM network | 2+ |

With 100 direct meters, 100 gateways and 100 multi-network SIMs, each shop package is RM3,723 and the yearly recurring is RM816 per shop.

## Run it

Open `index.html` in a browser, or serve the folder:

```
npm start        # http://localhost:8000
npm test         # runs the pricing tests (Node 18+)
```

## Change prices

Edit `rates.js`. Prices are selling prices in RM, exclusive of SST, taken from the Rate Card tab of the costing workbook.

## Publish on GitHub Pages

Push the repo, then go to Settings > Pages and choose the `main` branch, root folder.

## Files

| File | Purpose |
|---|---|
| `index.html`, `style.css`, `app.js` | page and wiring |
| `calculator.js` | pricing logic, no DOM, unit-tested |
| `rates.js` | unit prices |
| `test/calculator.test.js` | tests |

## Open points

- Platform subscription is charged per meter, as in the original brief. The costing workbook's Rate Card says one per AMR set, not per meter. Confirm which applies.
- Gateway quantity is entered directly. The example quote assumes one gateway per shop.
- EMH and higher-accuracy meters, the weather station and firmware items from the workbook are not included.
