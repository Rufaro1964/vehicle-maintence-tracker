# Copilot Instructions for Vehicle Maintenance Tracker

## Project Overview
- **Type:** React single-page application (SPA) for tracking vehicle maintenance, issues, and service schedules.
- **Structure:**
  - All source code is in `src/`.
  - UI is component-based, with each major feature in its own file under `src/components/`.
  - Sample/mock data is in `src/data/sampleData.js`.
  - Styles are in `src/styles/` and use CSS variables for theming.

## Key Components & Data Flow
- **App.js** is the root component. It manages global state (active tab, modal, and all vehicle data) and passes data/handlers to children.
- **Dashboard** displays fleet stats and upcoming services, using `StatsCard` and `UpcomingServices`.
- **TabNavigation** controls which main view is active (Vehicles, Issues, Maintenance, Schedule).
- **VehicleList**, **IssuesLog**, **MaintenanceRecords**, **ServiceSchedule**: Each renders a table for its data type. All are controlled by the current tab.
- **AddVehicleModal** (in `AddVehicleModel.jsx`): Modal for adding a new vehicle. Controlled by `App.js` state.
- **Data updates**: All data is kept in `App.js` state. Adding a vehicle updates the `vehicles` array. No backend/API—data is in-memory only.

## Developer Workflows
- **Start dev server:** `npm start` (runs on http://localhost:3000)
- **Run tests:** `npm test` (uses Jest and React Testing Library)
- **Build for production:** `npm run build`
- **Eject (advanced):** `npm run eject` (irreversible)

## Conventions & Patterns
- **Component naming:** Each React component is in its own file, named `ComponentName.jsx`.
- **Props:** Data and event handlers are passed top-down via props. No context or Redux.
- **Styling:** Use CSS classes defined in `src/styles/components.css` and `src/App.css`. Color variables are defined in `:root`.
- **Icons:** Font Awesome is loaded via CDN in `public/index.html`.
- **No API calls:** All data is local. For real backend, replace `sampleData` and update state logic in `App.js`.
- **Modal pattern:** Modals are conditionally rendered based on state (see `AddVehicleModal`).
- **Tab pattern:** Tabs are controlled by `activeTab` state in `App.js` and `TabNavigation`.

## Integration Points
- **External dependencies:** Only React, ReactDOM, and react-scripts (see `package.json`).
- **Testing:** Tests are in `src/App.test.js` and use Jest/RTL. Setup in `src/setupTests.js`.
- **Static assets:** Place images/icons in `public/`.

## Examples
- To add a new feature, create a new component in `src/components/` and import it in `App.js`.
- To add a new data type, extend `sampleData` and update state/props in `App.js`.

## Key Files
- `src/App.js` — main app logic and state
- `src/components/` — all UI components
- `src/data/sampleData.js` — mock data
- `src/styles/components.css` — main styles
- `package.json` — scripts and dependencies

---

**For AI agents:**
- Always update state in `App.js` for data changes.
- Follow the component/prop pattern for new features.
- Use existing CSS classes for styling.
- Do not introduce new dependencies without user approval.
