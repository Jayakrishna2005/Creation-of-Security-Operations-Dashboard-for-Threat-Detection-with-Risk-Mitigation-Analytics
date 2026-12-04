# SentinelAI — Design System & Engineering Notes
**Author:** Principal Front-End Engineer & Product Designer  
**Reference Feel:** Linear, Datadog, CrowdStrike Falcon, Cloudflare, Sentry, Grafana  
**Core Thesis:** Calm, dense, precise, utilitarian. A command platform a tier-3 SOC analyst would operate for 8 hours without visual fatigue. Information first, decoration last.

---

## 1. The BANNED List (What We Never Do)
These patterns immediately signal unpolished, AI-generated prototypes and are strictly prohibited:
- ❌ **No Purple-to-Cyan Gradients or Neon Glows:** No glowing cyan borders, no neon buttons, no text-shadow glows.
- ❌ **No Glassmorphism on Every Card:** No universal `backdrop-blur`, no translucent bubble cards. Panels are solid, opaque, layered surfaces.
- ❌ **No Emojis as Icons:** Zero emojis in navigation, headers, or cards. Lucide icons only (16px, 1.5px stroke, monochromatic).
- ❌ **No Cloned Symmetric Layouts:** No identical 4-box KPI rows with huge gradient numbers. Hierarchy is asymmetric and purposeful.
- ❌ **No Sci-Fi / Toy Decoration:** No matrix rain, no floating particle constellations, no decrypted/scrambled text, no glitch text on alerts.
- ❌ **No Marketing Fluff:** No "Empower your security", "Next-gen AI", or "Seamless posture". All copy is short, factual, and written like an infrastructure engineer (e.g., *"3 hosts contacted a known C2 in the last 15 min"*).
- ❌ **No Round Fake Numbers:** No identical timestamps, no fake "100%", no round "1,000" EPS. Real telemetry is messy: `6,812 eps`, `192.168.1.50`, uneven intervals.

---

## 2. Color Palette & Tonal Depth

Depth is created through **subtle 1px borders and distinct tonal steps**, not heavy box-shadows or neon glow.

| Token | Hex Value | Usage |
| :--- | :--- | :--- |
| `bg-base` | `#0E1116` | Application canvas backdrop |
| `bg-panel` | `#151A21` | Main container cards and structural panels |
| `bg-raised` | `#1C232C` | Modals, dropdowns, table headers, hover states |
| `bg-subtle` | `#232B36` | Active selection, input backgrounds |
| `border-subtle` | `#262E39` | 1px dividers, card boundaries, table cell borders |
| `border-strong` | `#364150` | Focused inputs, active tabs, prominent borders |

### Restrained Brand Accent: Enterprise Blue (`#3B82F6`)
Used with extreme discipline:
- Primary CTA button background
- Active navigation sidebar tab indicator
- Active filter pill selection
- Key chart metric line
*(Never used for decorative borders, background gradients, or ambient glows).*

### Semantic Severity Taxonomy (Muted, High-Contrast)
Saturated color is reserved strictly for threat severity:

| Severity | Color | Background Tint | Border | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Critical** | `#E5484D` | `rgba(229, 72, 77, 0.12)` | `rgba(229, 72, 77, 0.3)` | Active reverse shells, ransomware execution |
| **High** | `#F08A24` | `rgba(240, 138, 36, 0.12)` | `rgba(240, 138, 36, 0.3)` | Brute-force bursts, privilege escalation |
| **Medium** | `#E5B800` | `rgba(229, 184, 0, 0.12)` | `rgba(229, 184, 0, 0.28)` | Port sweeps, policy violations |
| **Low / Clean** | `#3FB67D` | `rgba(63, 182, 125, 0.12)` | `rgba(63, 182, 125, 0.28)` | Routine benign ingress, authorized SSO |
| **Info / Neutral** | `#8B949E` | `rgba(139, 148, 158, 0.1)` | `rgba(139, 148, 158, 0.25)` | Informational telemetry, audit checkpoints |

---

## 3. Typography & Information Hierarchy

- **UI Font:** `Inter` (sentence-case, medium/semibold contrast).
- **Data Font:** `JetBrains Mono` with `tabular-nums` for all IP addresses, hashes, CVE codes, timestamps, and numerical statistics.
- **Type Scale:**
  - `Display / KPI`: 24px–28px, Bold (`700`), `tabular-nums`
  - `Page Heading`: 18px–20px, Semibold (`600`)
  - `Section Title`: 14px, Medium (`500`)
  - `Body / Cell Text`: 13px, Regular (`400`)
  - `Caption / Meta`: 11px–12px, Regular (`400`), muted (`#8B949E`)
  - `Micro Tag`: 10px, Semibold (`600`), uppercase tracking-wider

---

## 4. Spacing, Geometry & Density

- **Controls Radius:** `6px` (`rounded-md` on buttons, inputs, pills, select dropdowns).
- **Panel Radius:** `8px` (`rounded-lg` on structural cards and containers). Never rounded bubbles.
- **Table Density:** Compact `32px`–`36px` row heights, `8px` vertical padding, `12px` horizontal padding. Monospace numerical alignment.
- **Asymmetric Layout:** Avoid 4 identical boxes. One dominant operational workspace per view, paired with supporting side panels of varying dimensions.

---

## 5. The Two Showpiece Visuals

To keep the platform memorable without visual noise, exactly **two** graphics carry visual weight:
1. **The 3D Attack Globe:** Built with dark muted land points, thin crisp attack arcs, and subtle pinpoint impact flashes. No spinning neon flares.
2. **The Force-Directed Kill-Chain Graph:** Clean topological canvas with crisp monochromatic and severity-colored nodes, connecting attacker IP $\to$ CVE $\to$ gateway $\to$ infected host $\to$ crown-jewel database.

---

## 6. Motion & Micro-Interactions

- **Speed:** Fast transitions (120ms–180ms ease-out). No bouncy springs.
- **Purpose:**
  - New incoming telemetry row gently highlights and settles into place.
  - Live pulse dot on the streaming WebSocket indicator.
  - Active tab underline smoothly glides with layout animations.
  - Incident containment transitions from `APPLYING...` to `ENFORCED` with subtle check confirmation.
  - Respects `@media (prefers-reduced-motion: reduce)`.
