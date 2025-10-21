# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a surf forecasting application built with React, TypeScript, Vite, and Tailwind CSS v3. The app displays surf conditions with a premium glassmorphism UI and integrates with the Stormglass API for real-time surf data.

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Type-check without emitting (runs before build)
tsc -b

# Lint all files
npm run lint

# Preview production build
npm run preview
```

## Architecture

### Directory Structure

- `src/components/` - Reusable UI components (e.g., SurfSpotCard)
- `src/features/` - Feature-specific components organized by domain (e.g., forecast)
- `src/hooks/` - Custom React hooks for data fetching and state management
- `src/services/` - API clients and external service integrations
- `src/types/` - TypeScript type definitions and interfaces
- `src/utils/` - Utility functions and helpers

### Key Architectural Patterns

**Service Layer Pattern**: The `surfApi` service in `src/services/surfApi.ts` provides a centralized interface for data fetching. Currently uses mock data - replace with actual API endpoints when integrating real surf data services.

**Custom Hooks for Data**: Data fetching logic is encapsulated in custom hooks (e.g., `useSurfSpots`). These hooks manage loading states, errors, and cleanup, following React best practices for async operations.

**Type-First Development**: All domain models are defined in `src/types/`. The core types are:
- `SurfSpot` - Represents a surf location
- `SurfConditions` - Current conditions at a spot
- `SurfForecast` - Time-series forecast data

### Styling

**Modern Minimal Design System**: The app uses a clean, professional interface with:
- Tailwind CSS v3 for utility classes
- White background with blue gradient accents
- Clean white cards with subtle shadows (`GlassCard` component)
- Minimalist typography with extralight fonts
- Blue to cyan gradients for CTAs and highlights
- **IMPORTANT**: Never use emojis in the UI - keep it clean and professional

### Data Flow

**Stormglass API Integration**:
- `src/services/stormglassApi.ts` - API client for fetching surf data
- `src/hooks/useSurfData.ts` - React hook that fetches and manages data
- `src/utils/dataTransform.ts` - Transforms API data into simplified conditions and calculates surf quality

**Surf Quality Algorithm**: The app calculates surf quality (epic/good/fair/poor) based on:
- Wave height (ideal: 4-8ft)
- Wind speed and direction (offshore is best)
- Wave period (longer is better)

### TypeScript Configuration

The project uses TypeScript project references:
- `tsconfig.json` - Root config that references app and node configs
- `tsconfig.app.json` - App source code config (strict mode enabled)
- `tsconfig.node.json` - Vite config file types

**Important**: Type imports must use `import type` syntax due to `verbatimModuleSyntax` setting.

### Linting

ESLint is configured with:
- TypeScript ESLint recommended rules
- React Hooks plugin for proper hook usage
- React Refresh plugin for Vite HMR compatibility

## API Configuration

### Stormglass API Setup

1. Get a free API key from https://stormglass.io/
2. Add to `.env` file:
   ```
   VITE_STORMGLASS_API_KEY=your_key_here
   ```
3. Restart dev server

**Important Notes**:
- Free tier: 10 requests/day
- React StrictMode is disabled to prevent duplicate API calls
- The `useSurfData` hook uses a ref to ensure only one API call on mount
- API quota resets at midnight UTC

### Development Mode

To avoid using API quota during development, switch to `TestApi.tsx` in `src/main.tsx`:
```tsx
import { TestApi } from './TestApi.tsx'
createRoot(document.getElementById('root')!).render(<TestApi />)
```

For full dashboard with mock data, switch back to `App.tsx`.
