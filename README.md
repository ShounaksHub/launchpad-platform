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

- Node.js (v18+)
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
