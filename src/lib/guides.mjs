// Pillar guide sections for the biggest lakes. Each entry gets the live lake object, so every number about "now" comes from the data.
// Fixed thresholds: Reclamation 2007 Interim Guidelines + 2019 Lower Basin Drought Contingency Plan (Lake Mead);
// LCRA Highland Lakes operations (Lake Travis).
const f = (x, d = 1) => Number(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

// The previous record was about 1,041 ft (July 2022); the 2026 readings went below it.
const D = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' });
const meadLow = (l) => {
  const y = [...l.yearly].sort((a, b) => a.low - b.low)[0];
  if (!y || y.low >= 1040.8) return 'The lowest level since the lake first filled was about 1,041 ft in late July 2022.';
  const up = l.now - y.low;
  return `The lowest level since the lake first filled is <strong>${f(y.low, 2)} ft</strong>, on ${D(y.low_date)}. The record before 2026 was about 1,041 ft, in late July 2022. ${up < 0.05 ? 'The lake is at that record low now.' : `Today the lake is ${f(up, 1)} ft above the new low.`}`;
};

const MEAD_TIERS = [
  [1229, 'Full pool', 'Top of the conservation pool.'],
  [1090, 'DCP contributions begin', 'Arizona, Nevada and California start leaving water in the lake under the Drought Contingency Plan.'],
  [1075, 'Tier 1 shortage', 'Cuts to Arizona, Nevada and Mexico.'],
  [1050, 'Tier 2a shortage', 'Deeper cuts.'],
  [1045, 'Tier 2b shortage', 'Deeper cuts; California starts contributing under the DCP.'],
  [1025, 'Tier 3 shortage', 'Largest scheduled cuts.'],
  [950, 'Minimum power pool', 'Below this, Hoover Dam can no longer generate electricity.'],
  [895, 'Dead pool', 'Water can no longer flow out of the dam by gravity.'],
];

// Boat ramps: minimum safe elevations and notes published by the National Park Service, "Changing Lake Levels" pages, read 23 Dec 2026.
// [ramp, minimum safe elevation (ft), NPS note]. Re-check when NPS changes its table.
const RAMPS = {
  'lake-mead': { url: 'https://www.nps.gov/lake/planyourvisit/changing-lake-levels.htm', rows: [
    ['Hemenway Harbor', 1030, 'Pipe mat, 4 lanes'], ['Echo Bay', 1035, 'Being extended to work at lower levels; no houseboats'], ['South Cove', 1035, 'Primitive ramp; the concrete ramp is closed'],
    ['Temple Bar', 950, 'Marina-run mat'], ['Callville Bay', 1065, 'Listed as open below this level, on a marina-run mat']] },
  'lake-powell': { url: 'https://www.nps.gov/glca/learn/changing-lake-levels.htm', rows: [
    ['Wahweap Stateline Auxiliary', 3515, 'Motorized boats; plate mats needed at 3,524 ft'], ['Bullfrog North', 3525, 'All vessels, launch at your own risk'], ['Wahweap Main', 3545, 'Paddlecraft only below this level'],
    ['Bullfrog Main Spur', 3549, 'Paddlecraft only below this level'], ['Halls Crossing', 3557, 'Closed to all vessels below this level'], ['Wahweap Stateline', 3567, 'Paddlecraft only below this level'],
    ['Bullfrog Main', 3578, 'Paddlecraft only below this level'], ['Castle Rock Cut (channel)', 3583, 'Shortcut channel, not a ramp'], ['Antelope Point Public', 3588, 'Paddlecraft only below this level'], ['Hite', 3650, 'Out of the water']] },
};
const ramps = (l) => {
  const R = RAMPS[l.slug], rows = [...R.rows].sort((a, b) => a[1] - b[1]), ok = rows.filter((x) => l.now >= x[1]);
  return { id: 'ramps', h: `${l.name} boat ramps at today's level`, html: `<p>At <strong>${f(l.now, 2)} ft</strong> the lake is above the National Park Service's minimum safe level for <strong>${ok.length ? ok.map((x) => x[0]).join(', ') : 'none of these ramps'}</strong>.</p>
<div class="scroll"><table><tr><th>Ramp</th><th class="num">Minimum safe level (ft)</th><th class="num">Lake today vs minimum</th><th>Park Service note</th></tr>
${rows.map(([n, e, w]) => `<tr><td>${n}</td><td class="num">${f(e, 0)}</td><td class="num ${l.now >= e ? 'up' : 'down'}">${l.now >= e ? '+' : '−'}${f(Math.abs(l.now - e))} ft</td><td>${w}</td></tr>`).join('')}</table></div>
<p>The level is live; the minimums and notes were read on December 23, 2026. A ramp can close for wind, repairs or crowding at any level, so check the <a href="${R.url}" rel="nofollow">Park Service ramp status</a> before you tow a boat.</p>` };
};

export const GUIDES = {
  'lake-powell': (l) => [ramps(l)],
  'lake-mead': (l) => [
    ramps(l),
    { id: 'shortage', h: 'Lake Mead levels that matter', html: `<p>Lake Mead's level decides how much Colorado River water Arizona, Nevada, California and Mexico receive. Shortage tiers are set each August from Reclamation's 24-Month Study projection for 1 January, not from the day's reading, but the thresholds are fixed elevations:</p>
<div class="scroll"><table><tr><th class="num">Elevation (ft)</th><th>Threshold</th><th>What happens</th><th class="num">Today vs threshold</th></tr>
${MEAD_TIERS.map(([e, n, w]) => `<tr><td class="num">${f(e, 0)}</td><td>${n}</td><td>${w}</td><td class="num ${l.now >= e ? 'up' : 'down'}">${l.now >= e ? '+' : '−'}${f(Math.abs(l.now - e))} ft</td></tr>`).join('')}</table></div>
<p>Today's level of <strong>${f(l.now, 2)} ft</strong> is ${f(1229 - l.now)} ft below full pool. ${meadLow(l)} The 2007 guidelines and the Drought Contingency Plan run through 2026, and new operating rules for the Colorado River after 2026 are being negotiated, so the tier table may change.</p>` },
    { id: 'why', h: 'Why Lake Mead is low', html: `<p>Lake Mead is filled almost entirely by the Colorado River, released from <a href="/arizona/lake-powell/">Lake Powell</a> upstream through Glen Canyon Dam. Since 2000 the river has run well below the 20th-century average while the basin's water allocations stayed the same, so both reservoirs have drawn down. A big snow year in the Rockies (as in 2023) can lift the lake by 20 to 30 feet; a dry year lowers it by a similar amount. Read more in <a href="/colorado-river-shortage-levels/">Colorado River shortage levels explained</a>.</p>` },
    { id: 'visit', h: 'What the level means for visitors', html: `<p>Low water closes or shortens boat launch ramps, exposes new rocks and sandbars, and moves marinas. See the ramp table above. Swimming beaches and fishing are open at all levels, but distances from parking to the water grow as the lake drops.</p>` },
  ],
  'lake-travis': (l) => [
    { id: 'levels', h: 'Lake Travis levels that matter', html: `<p>Lake Travis is a flood-control and water-supply reservoir run by the Lower Colorado River Authority (LCRA). Its level swings more than almost any lake in Texas: it has been as high as ${f(l.record?.high ?? 710.3)} ft (December 1991) and far below full in long droughts (see the year-by-year table above).</p>
<div class="scroll"><table><tr><th class="num">Elevation (ft)</th><th>Meaning</th><th class="num">Today vs level</th></tr>
${[[714, 'Mansfield Dam spillway crest: water flows over the spillway'], [681, 'Full: top of the conservation pool']].map(([e, m]) => `<tr><td class="num">${e}</td><td>${m}</td><td class="num ${l.now >= e ? 'up' : 'down'}">${l.now >= e ? '+' : '−'}${f(Math.abs(l.now - e))} ft</td></tr>`).join('')}</table></div>
<p>Above 681 ft the extra water is flood storage, and the LCRA releases it through Mansfield Dam's floodgates on instructions from the U.S. Army Corps of Engineers. Today the lake is at <strong>${f(l.now, 2)} ft</strong>, ${l.now >= 681 ? `${f(l.now - 681)} ft above full` : `${f(681 - l.now)} ft below full`}.</p>` },
    { id: 'highland', h: 'Lake Travis and the Highland Lakes', html: `<p>Lake Travis is one of six Highland Lakes on the Colorado River of Texas. Only two of them, <a href="/texas/lake-buchanan/">Lake Buchanan</a> and Lake Travis, are water-supply reservoirs whose levels rise and fall. The others (Inks Lake, Lake LBJ, Lake Marble Falls and Lake Austin) are kept at nearly constant levels. See <a href="/highland-lakes-texas/">Highland Lakes levels explained</a>.</p>` },
    { id: 'why-travis', h: 'Why Lake Travis rises so fast', html: `<p>The lake drains a large, steep part of the Texas Hill Country. Heavy rain over the Llano, Pedernales and upper Colorado rivers can raise it by tens of feet in a few days, as in July 2025, while a long drought lowers it slowly by evaporation and water use. That is why the 12-month chart above often shows long slow declines broken by sharp jumps.</p>` },
  ],
};
