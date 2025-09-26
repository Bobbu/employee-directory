# Employee Directory

A Next.js-based global employee directory application that displays employee information in both list and map views, with timezone awareness to facilitate global team coordination.

## Features

- **Dual View Modes**: Switch between list and interactive map views
- **Timezone Awareness**: Real-time local times and business hours indicators
- **Interactive World Map**: Employee locations with color-coded timezone pins
- **Responsive Design**: Works seamlessly across desktop and mobile devices

## Screenshots

### List View
![List View](Screenshot_ListView.png)

### Map View
![Map View](Screenshot_MapView.png)

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4
- **Maps**: Leaflet with react-leaflet
- **Timezone Handling**: date-fns-tz
- **Icons**: Lucide React
- **Language**: TypeScript

## Getting Started

### Development

```bash
npm install
npm run dev
```

The application will start on port 3001 (or 3000 if available).

### Production

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

## Documentation

- **[CLAUDE.md](CLAUDE.md)** - Development guide and architecture documentation for Claude Code
- **[PRD.md](PRD.md)** - Product Requirements Document with detailed feature specifications

## Project Structure

```
├── app/                    # Next.js App Router pages
├── components/            # React components
├── lib/                   # Utility functions and data
└── Documentation files
```

For detailed architecture information and development guidelines, see [CLAUDE.md](CLAUDE.md).
