# How expensive is an accessible dashboard?

Two instrument clusters fed by the same vehicle data. The **typical** one relies on color alone, like most dashboards. The **accessible** one encodes urgency with shape, position, text and sound, and stays readable for drivers with color vision deficiency.

About 1 in 12 men has some form of color blindness. In a typical cluster, a red "stop now" light and an amber "service soon" light can look the same to them.

This project measures what fixing that costs, in tickets and in code.

![Both clusters with oil pressure and ABS faults, seen with deuteranopia](docs/oil-pressure-deuteranopia.png)

*Oil pressure (stop now) and an ABS fault (service soon), simulated with deuteranopia. Top: the lights look the same. Bottom: shape and text still tell them apart.*

## Run it

You need Node 20 or newer.

```bash
# 1. Optional: the VSS Playground simulator
cd simulator
npm install
npm start            # ws://localhost:8090

# 2. The cluster
cd ../cluster
npm install
npm run dev          # http://localhost:5173
```

The cluster tries the simulator first. If it isn't running, it runs the same engine inside the browser, so the demo also works as a static site.

```bash
npm run build        # static site in cluster/dist
npm run measure      # bundle size and source lines of each cluster
```

## How it's built

```
engine/              Shared by the simulator and the browser. No dependencies.
  signals.js         The VSS signals used, with their official paths
  scenarios.js       Driving scenarios as keyframes
  engine.js          Plays a scenario over time; lets you override any signal
  rules.js           Vehicle state → warning lights, with ISO color and severity
simulator/           VSS Playground: streams the state over WebSocket (10 Hz)
cluster/             Qwik app
  src/components/cluster/shared/       Speedometer, gauges, icons
  src/components/cluster/typical/      Color only
  src/components/cluster/accessible/   Shape, position, text, sound
  src/components/cvd-filters.tsx       Color-blindness simulation (demo tool)
BACKLOG.md           The cost, as estimated tickets
```

## Design decisions

**1. Severity is judged in context, not fixed per light.** The parking brake light means "fine" when parked and "danger" when moving. A typical cluster shows it red in both cases, which teaches drivers to ignore red. The rules give every light two answers: its fixed ISO color (used by the typical cluster) and its severity in context (used by the accessible one).

**2. Severity is encoded five ways, so no single sense carries it alone.**

| Severity | Shape | Position | Text | Sound |
| --- | --- | --- | --- | --- |
| Critical: stop now | Solid octagon | Center, largest | "Stop" + title + action | Three rising tones |
| Warning: deal with it soon | Triangle outline | Listed under the critical one | "Soon" + title | One soft tone |
| Info: a system is on | Plain icon | Bottom row | Label | None |

Color is the fifth channel, not the first.

**3. Gauges don't rely on a red zone.** The danger zone is hatched, and the value is shown as a number: 88°C, 64%.

**4. Two palettes.** ISO colors (familiar), or Okabe–Ito, a palette designed to stay distinguishable for the most common color vision deficiencies. Hues also differ in lightness.

**5. Motion respects the driver.** With reduced motion on, the critical message stops pulsing and gets a thicker border instead. The meaning stays; the movement goes.

**6. Data follows a public standard.** Signal paths come from the COVESA Vehicle Signal Specification, so the same cluster could read from any VSS-compatible source.

## What it costs

See [BACKLOG.md](BACKLOG.md). Measured in code, the accessible cluster adds **3.0 KB minified, 1.1 KB gzipped**.

## Next steps

- Talk to color-blind drivers: show both clusters and ask "what does this light mean, and what would you do?"
- Test with real drivers using a phone or a tablet as the cluster.
- Add a driving-distraction lens: time to understand each warning, with and without the accessible version.

## Sources

- COVESA Vehicle Signal Specification, main branch (commit 9dd09ad, Nov 2026): github.com/COVESA/vehicle_signal_specification
- Machado, Oliveira and Fernandes (2009), *A Physiologically-based Model for Simulation of Color Vision Deficiency*, IEEE TVCG. Matrices used for the simulation, severity 1.0.
- Okabe and Ito, *Color Universal Design*: color-blind friendly palette.
- ISO 2575: road vehicle symbols and the red / amber / green / blue convention for telltales.
- Euro NCAP 2026 protocols: physical controls for essential functions to limit eyes-off-road time.

Independent concept. Not affiliated with any car manufacturer. Icons drawn from scratch.
