// Pillar guide sections for the biggest lakes. Each entry gets the live lake object, so every number about "now" comes from the data.
// Fixed thresholds: Reclamation 2007 Interim Guidelines + 2019 Lower Basin Drought Contingency Plan (Lake Mead);
// LCRA Highland Lakes operations (Lake Travis).
const f = (x, d = 1) => Number(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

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

export const GUIDES = {
  'lake-mead': (l) => [
    { id: 'shortage', h: 'Lake Mead levels that matter', html: `<p>Lake Mead's level decides how much Colorado River water Arizona, Nevada, California and Mexico receive. Shortage tiers are set each August from Reclamation's 24-Month Study projection for 1 January, not from the day's reading, but the thresholds are fixed elevations:</p>
<div class="scroll"><table><tr><th class="num">Elevation (ft)</th><th>Threshold</th><th>What happens</th><th class="num">Today vs threshold</th></tr>
${MEAD_TIERS.map(([e, n, w]) => `<tr><td class="num">${f(e, 0)}</td><td>${n}</td><td>${w}</td><td class="num ${l.now >= e ? 'up' : 'down'}">${l.now >= e ? '+' : '−'}${f(Math.abs(l.now - e))} ft</td></tr>`).join('')}</table></div>
<p>Today's level of <strong>${f(l.now, 2)} ft</strong> is ${f(1229 - l.now)} ft below full pool. The lowest level since the lake first filled was about 1,041 ft in late July 2022${l.now < 1040.8 ? '; today it is below that' : l.now < 1046 ? '; the lake is back near that record low now' : ''}. The 2007 guidelines and the Drought Contingency Plan run through 2026, and new operating rules for the Colorado River after 2026 are being negotiated, so the tier table may change.</p>` },
    { id: 'why', h: 'Why Lake Mead is low', html: `<p>Lake Mead is filled almost entirely by the Colorado River, released from <a href="/arizona/lake-powell/">Lake Powell</a> upstream through Glen Canyon Dam. Since 2000 the river has run well below the 20th-century average while the basin's water allocations stayed the same, so both reservoirs have drawn down. A big snow year in the Rockies (as in 2023) can lift the lake by 20 to 30 feet; a dry year lowers it by a similar amount. Read more in <a href="/colorado-river-shortage-levels/">Colorado River shortage levels explained</a>.</p>` },
    { id: 'visit', h: 'What the level means for visitors', html: `<p>Low water closes or shortens boat launch ramps, exposes new rocks and sandbars, and moves marinas. The National Park Service (Lake Mead National Recreation Area) publishes which launch ramps are open at each level; check it before towing a boat. Swimming beaches and fishing are open at all levels, but distances from parking to the water grow as the lake drops.</p>` },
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
