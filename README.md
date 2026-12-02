<div align="center">
  <img src="docs/assets/launchpad-banner.svg" alt="LaunchPad Orbital Logistics Banner" width="100%" />
  <br /><br />
  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-8.3-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  </p>
  <table>
    <tr>
      <td width="50%"><img src="src/assets/hero.png" alt="LaunchPad Orbital Visual" width="100%" /></td>
      <td width="50%"><img src="docs/assets/orbital-telemetry.gif" alt="240-Channel Telemetry Console" width="100%" /></td>
    </tr>
  </table>
</div>

<br />

# LaunchPad — Orbital Logistics & Payload Deployment Platform

Next-generation space-tech platform engineered for mission-critical orbital logistics, automated flight trajectory calculation, satellite telemetry sync, and commercial launch manifest coordination.

Built with **React**, **Tailwind CSS v3.4**, and **Vite**, implementing the **Aetheric Velocity** design system extracted from Google Stitch.

---

## 🚀 Features

- **Orbital HUD & Telemetry Console**: Real-time telemetry monitoring (altitude, velocity, thrust %, RCS reserves, approach corridor delta-V calculation).
- **Autonomous Trajectory Planning**: Interactive vector plots and flight parameter tracking (periapsis / apoapsis optimization).
- **Live 240-Channel Sensor Stream**: Sub-millisecond ground-station synchronization across power, guidance, radiation, and downlink channels.
- **Rideshare & Constellation Dispatch**: Automated payload manifest slot coordination with direct FAA & ITU regulatory compliance.
- **Interactive Trajectory Solver Modal**: Run customizable Monte Carlo simulation sequences with real-time logging.
- **Dynamic Pricing Engine**: Flexible Monthly / Annual Orbit billing toggle with glassmorphic tier breakdown.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v3.4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/) & Google Material Symbols
- **Design System**: Aetheric Velocity (Tokens documented in [DESIGN.md](./DESIGN.md))

---

## 📦 Getting Started

### Prerequisites

- Node.js 20.19+ (20.x) or 22.12+ (required by the locked Vite and React plugin versions)
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/ShounaksHub/launchpad-platform.git

# Navigate to project directory
cd launchpad-platform

# Install dependencies
npm install

# Start local development server
npm run dev
```

The dev server will spin up on `http://localhost:5173/`.

### Production Build

```bash
npm run build
npm run preview
```

---

## 📜 License

MIT License. Designed and built with Google Stitch and Antigravity.
