# Backlog: what does the accessible version cost?

The cost of accessibility, measured the way a product team measures anything: as tickets, estimated in story points.

**These are initial estimates. Re-estimate each ticket with your own criteria** (or as a team, with planning poker) and log the real hours as you work, so the final number is yours.

Reference scale: 1 pt ≈ 2–4 h · 2 pts ≈ 4–6 h · 3 pts ≈ 6–10 h · 5 pts ≈ 12–20 h.

## Shared: both clusters need these

| Ticket | Description | Points | Real hours |
| --- | --- | --- | --- |
| S1 | Connect to vehicle data (VSS simulator over WebSocket + in-browser fallback) | 5 | |
| S2 | Speedometer | 3 | |
| S3 | Coolant and fuel gauges | 2 | |
| S4 | Telltale icon set | 5 | |
| S5 | Rules: vehicle signals → warning lights | 3 | |
| **Subtotal** | | **18** | |

## Typical only

| Ticket | Description | Points | Real hours |
| --- | --- | --- | --- |
| T1 | Fixed row of lights in ISO colors | 2 | |
| **Subtotal** | | **2** | |

## Accessible only: the extra cost

| Ticket | Description | Points | Real hours |
| --- | --- | --- | --- |
| A1 | Severity in context (parking brake parked vs moving, seatbelt by speed, coolant thresholds) | 3 | |
| A2 | Severity badges by shape: octagon, triangle, plain | 2 | |
| A3 | Message zone: the most urgent light in the center with title and action, the rest listed by urgency | 3 | |
| A4 | Hatched danger zones and numeric readouts on gauges | 1 | |
| A5 | Color-blind safe palette (Okabe–Ito) as an option | 1 | |
| A6 | Sound cues for critical and warning | 2 | |
| A7 | Reduced-motion support | 1 | |
| A8 | Testing: color-blindness simulation, contrast checks | 2 | |
| **Subtotal** | | **15** | |

## The two ways to read it

- **As a standalone demo:** typical = 20 pts, accessible = 33 pts. Accessibility is 13 extra points: about 65% more work.
- **As part of a real cluster program:** a production cluster also includes navigation, driver assistance, media, settings, localization, certification and hardware integration, typically hundreds of points. The same 13 points become a small percentage of the total.

Both readings are true. The second one is the one that matters when someone says accessibility "is too expensive".

## Measured in code (npm run measure)

| | Minified | Gzip |
| --- | --- | --- |
| Typical cluster | 9.3 KB | 3.4 KB |
| Accessible cluster | 12.3 KB | 4.5 KB |
| **Extra** | **3.0 KB** | **1.1 KB** |

Source lines: 178 shared, 42 typical only, 169 accessible only.
