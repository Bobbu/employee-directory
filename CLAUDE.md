# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a NextJS-based global employee directory application that displays employee information in both list and map views, with timezone awareness to facilitate global team coordination. The application features an interactive world map showing employee locations and real-time timezone information.

## Development Commands

### Core Commands
- `npm run dev` - Start development server (usually runs on port 3001 if 3000 is occupied)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Architecture Overview

### Technology Stack
- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4
- **Maps**: Leaflet with react-leaflet for interactive maps
- **Timezone Handling**: date-fns-tz for timezone calculations
- **Icons**: Lucide React
- **Language**: TypeScript

### Project Structure
```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Main page with view toggle
│   └── globals.css        # Global styles + Leaflet CSS
├── components/            # React components
│   ├── EmployeeCard.tsx   # Individual employee card with timezone info
│   ├── EmployeeList.tsx   # Grid layout for employee cards
│   ├── EmployeeMap.tsx    # Wrapper for dynamic map loading
│   ├── LeafletMap.tsx     # Core map component with colored pins
│   └── TimezoneLegend.tsx # Map legend showing timezone colors
├── lib/                   # Utility functions and data
│   ├── types.ts           # TypeScript interfaces
│   ├── mockData.ts        # Employee data with timezone info
│   └── timezoneUtils.ts   # Timezone calculations and color mapping
└── PRD.md                 # Product Requirements Document
```

### Key Architectural Patterns

#### Map Component Architecture
The map implementation uses a two-layer approach to handle SSR:
1. `EmployeeMap.tsx` - Wrapper component that dynamically imports the map with `ssr: false`
2. `LeafletMap.tsx` - Core map component that only renders client-side

This pattern prevents hydration mismatches since Leaflet requires browser APIs.

#### Timezone System
The timezone system is built around a centralized configuration in `timezoneUtils.ts`:
- `TIMEZONE_MAP` - Maps IANA timezone identifiers to colors, abbreviations, and UTC offsets
- Color-coded pins and cards use consistent styling across list and map views
- Real-time updates every minute for current local times
- Business hours logic (9 AM - 6 PM, weekdays only)

#### Data Flow
- Mock employee data in `lib/mockData.ts` includes timezone field
- Main page (`app/page.tsx`) manages view state and passes data to either list or map
- Both views consume the same employee data structure ensuring consistency

### Component Responsibilities

#### EmployeeCard
- Displays employee info with real-time timezone data
- Shows colored timezone indicator and business hours status
- Updates local time every minute via useEffect

#### LeafletMap
- Creates custom SVG icons with timezone colors
- Handles pin creation with availability indicators
- Manages map bounds to fit all employee locations

#### TimezoneLegend
- Collapsible legend showing timezone color mapping
- Positioned as overlay on map with proper z-index
- Explains availability indicators

### Important Implementation Notes

#### Map Rendering
- Always use `dynamic` import with `ssr: false` for Leaflet components
- Leaflet CSS must be imported in the component or globally
- Custom SVG icons are generated dynamically based on timezone colors

#### Timezone Calculations
- Use IANA timezone identifiers (e.g., "America/Los_Angeles")
- `formatInTimeZone` for displaying local times
- Business hours calculated based on employee's local time, not viewer's

#### Styling Patterns
- Tailwind utilities throughout with minimal custom CSS
- Consistent color scheme between map pins and card indicators
- Responsive grid layouts using Tailwind grid classes

### Path Aliases
The project uses `@/*` path alias mapping to the root directory, configured in `tsconfig.json`. Import from components and lib using absolute paths like `@/components/EmployeeCard` and `@/lib/types`.

### State Management
Currently uses local component state with useState. The main page manages the view toggle between list and map modes. No global state management is implemented - each component manages its own timezone updates and rendering state.