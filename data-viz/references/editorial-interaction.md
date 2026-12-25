# Editorial and Interactive Chart Craft

*Scope: Polish charts and dashboards that need to read as editorial, trustworthy, and implemented with real interaction quality. Use after the chart type is chosen and the Tufte integrity pass is clean.*

Source spine: Hyperagent public skill `nyt-data-viz` (alexmcdonnell-airtable/hyperagent-public-skills), which distilled NYT/Upshot chart-production patterns plus D3 failure cases. Treat it as a practitioner source, not a license to copy its typography or scripts wholesale.

## Editorial Frame

1. **One claim, not a label.** The headline should say what the reader should notice. The subtitle names unit, timeframe, and denominator. The source line stays visible.
2. **One hero accent.** Put the series or segment that matters in color; push comparison/context marks into gray. Use monotonic-luminance ramps for ordered data; use diverging color only when there is a meaningful center or zero.
3. **Direct labels before legends.** Label endpoints, notable categories, and annotated inflections where the eye already is. Legends are a fallback when direct labeling would create collisions.
4. **Chart-type discipline.** Line charts for time on editorial pages (in-app dashboards showing per-period counts or status use bars instead — see Product Dashboard Conventions), bars from zero for magnitude, dot/lollipop when zero is not meaningful, small multiples once too many series compete. Avoid dual y-axes and pie/donut charts unless the task is truly rough part-to-whole recognition.
5. **Mobile first.** At 375px wide, the crucial reading must still be visible without hover, tap, or a legend hunt. Interaction can enrich, but it cannot carry the main point.

## Annotation Rules

- Annotate the change, threshold, or exception, not the obvious chart mechanics.
- Give annotation text a subtle background-colored halo when it crosses marks or grids.
- Lift trough/edge labels off the data with leader lines; do not let labels share the same visual column as axis ticks.
- Use tabular numerals for labels, ticks, and tooltips so numeric columns do not jitter.
- Keep axes human-readable: units in labels, short tick formats, and only the gridlines needed for comparison.

## D3 Interaction Failure Checks

These bugs are easy to miss in static screenshots and show up immediately in a user test.

1. **Hit layer shares mark coordinates.** Append the transparent hover rectangle to the same margin-translated `<g>` as the marks. If the overlay lives on the SVG root while marks live in plot-space, `d3.pointer()` is offset by the margins and the wrong mark highlights.

```js
g.append("rect")
  .attr("width", innerWidth)
  .attr("height", innerHeight)
  .attr("fill", "transparent")
  .on("mousemove", function (event) {
    const [mx, my] = d3.pointer(event, this);
    // mx/my now match the plotted mark coordinates.
  });
```

2. **Proximity, not pixel hunting.** Do not require the pointer to land on a 2-3px dot. For a scatterplot, build a Delaunay/Voronoi hit field over plotted points and snap to the nearest valid datum. For a time crosshair comparing series, choose the nearest sampled time along x and report the values for that time. Preserve missing readings and name the time when sampling is irregular.

```js
const points = data.map((d) => [x(d.key), y(d.value), d]);
const delaunay = d3.Delaunay.from(points, (p) => p[0], (p) => p[1]);
const i = delaunay.find(mx, my);
```

3. **Tooltip anchors to the mark.** Position tooltips from the hovered mark's rendered bounds or a highlight node, not raw cursor coordinates. Cursor-following tips jitter, cover the point, and feel detached on dense charts.

4. **Domains cover the data.** Never hand-type a round axis cap without checking the actual max/min. Compute domains from the data, call `.nice()` if appropriate, then add explicit ticks only after the range is honest.

```js
const maxValue = d3.max(data, (d) => d.value);
const y = d3.scaleLinear().domain([0, maxValue]).nice().range([innerHeight, 0]);
```

5. **Interaction is not the explanation.** Hover states can reveal exact values and secondary context, but the main comparison, outlier, or trend must be legible before interaction.

## Gaps and isolated points in line charts

**Missing is not zero.** Break the line where readings are missing and omit their numeric values. Keep a measured zero at zero. If a run contains just one reading, draw a visible marker there even when the rest of the line has no dots (gwevans). Check again after filtering or changing the range. The first or last reading can become isolated too.

Try `[4, 6, null, 0, null, 8]` at regular intervals. Before hover you should see one segment from 4 to 6 and separate marks at 0 and 8. Check the zero against the baseline and the last mark at the plot edge. A tooltip can still report a value whose mark is missing.

## Chart motion during range changes and sorting

When movement helps someone track the same observation through an update (Karasakal), decide what still represents the same thing before interpolating.

- **Range change.** When Monday–Friday becomes Wednesday–Sunday, match Wednesday–Friday by series and timestamp. Pairing by array position would turn Monday into Wednesday. Keep missing runs separate throughout. If daily totals replace hourly samples, use a cut or fade where the aggregation changed.
- **Rescale or sort.** Key categories by stable ID and ticks by value. Move the scale, marks and labels together. If interrupted, resume from the displayed positions. Try reversing a sort halfway and check that a bar, its name and its tooltip still describe one record.
- **When to cut.** Show the final state directly under reduced motion. Keep the dashboard conventions below for product bars and figures. A mark should not appear to pass through zero because its data refreshed.

## Product Dashboard Conventions

For in-app dashboard charts (usage, sessions, health), not editorial pages. Source: Kosta's tactile-design skill, one production dashboard; see `design-craft` (tactile-design → layout-and-data) for the full theme.

- **Bars for counts per period and for status or health. Use a line only where the trend itself is the question** (latency, a balance over time), because a line invites optimising a trend the user can't act on.
- **Scope against the "time → line" default.** This rule covers in-app product dashboards only, and only discrete per-period counts and status. It does not override the line default for editorial pages, reports, and decks (Editorial Frame rule 4, chart-selection), and on a dashboard a continuous measure whose trajectory is the question still gets a line. When a dashboard request doesn't say which it is, ask what the reader does with the chart: compare periods (bars) or read a trajectory (line).
- **One natural period of the unit:** 24 hours, 7 days, 30 days or 12 months, not an arbitrary window.
- **Quiet frame:** dotted gridlines over a hairline baseline, a right-hand axis scale in tabular or mono figures so the numbers line up (mono is for the chart axis only; the same theme keeps table columns in the sans with tabular figures, never a mono column), and small rounded bar tops. Add no hue unless it means status.
- **Hover highlights one bar and dims the rest** (to about 35%), with its value on a small label. Bars fade in on a range change; they never sweep left to right or grow on load for style, and figures never animate. The latest bar may pulse to mean "now".
- **In a table, status is a coloured dot with its label, not a badge.** A column of pills competes with the data.
- **No observations.** Keep the axes and explain the absence in the plot area ("No readings available"). For partial data see Gaps and isolated points above. For the empty component see `design-craft` (component-details → Empty states).
- **One strong figure** with a small label under it beats a grid of small stat tiles; fold secondary numbers into the card they belong to.

## Prepublish Pass

- Headline makes a claim; subtitle states unit/timeframe/denominator.
- Source, sample size, and caveats are visible near the chart.
- The important series/category has one accent; background context is quieter.
- Labels sit next to marks; no avoidable legend.
- No dual axis, rainbow palette, decorative 3D, or chart type mismatch.
- At mobile width, the main point is readable without interaction.
- Hover hit test selects the nearest intended mark across the whole plot area.
- Tooltip does not cover the mark or flicker at panel edges.
- Axis domains include all outliers; projections/incomplete periods are visually distinguished.
