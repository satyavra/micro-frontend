# Microfrontend Architecture

A modern microfrontend application built with React, Vue, and Module Federation following best practices.

## Architecture Overview

This project demonstrates a production-ready microfrontend architecture with:

- **Shell Application** (React) - Main container app with routing
- **Dashboard Microfrontend** (React) - Analytics and metrics dashboard
- **Products Microfrontend** (Vue) - Product catalog and management
- **Shared Components** - Reusable UI components and utilities

## Project Structure

```
micro-frontend/
├── packages/
│   ├── shell/           # Main shell application (React)
│   ├── dashboard/       # Dashboard microfrontend (React)
│   ├── products/        # Products microfrontend (Vue)
│   └── shared/          # Shared components and utilities
├── package.json         # Root package with workspace configuration
└── README.md
```

## Features

### 🏗️ Module Federation
- Dynamic loading of microfrontends
- Shared dependencies to reduce bundle size
- Independent deployment capabilities

### 🎨 Shared Design System
- Reusable React components (Button, Card, LoadingSpinner)
- Event bus for cross-microfrontend communication
- API client utility for consistent data fetching

### 🔧 Best Practices
- Error boundaries and fallback handling
- Loading states and spinners
- TypeScript-ready architecture
- Modern webpack configuration

### 🚀 Development Experience
- Hot module replacement
- Individual microfrontend development
- Concurrent development servers

## Getting Started

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

```bash
# Install dependencies for all packages
npm run install:all

# Or install manually
npm install
npm install --workspaces
```

### Development

```bash
# Start all microfrontends concurrently
npm run dev

# Start individual applications
npm run dev:shell      # http://localhost:3000
npm run dev:dashboard  # http://localhost:3001
npm run dev:products   # http://localhost:3002
```

### Build

```bash
# Build all packages
npm run build

# Build individual packages
npm run build --workspace=shell
npm run build --workspace=dashboard
npm run build --workspace=products
```

### Clean

```bash
# Clean all node_modules and dist folders
npm run clean
```

## Microfrontend URLs

- **Shell**: http://localhost:3000
- **Dashboard**: http://localhost:3001
- **Products**: http://localhost:3002

## Architecture Details

### Module Federation Configuration

Each microfrontend exposes its components through Module Federation:

```javascript
// Shell consumes remote modules
remotes: {
  dashboard: "dashboard@http://localhost:3001/remoteEntry.js",
  products: "products@http://localhost:3002/remoteEntry.js"
}

// Dashboard exposes components
exposes: {
  "./Dashboard": "./src/Dashboard"
}

// Products exposes components
exposes: {
  "./Products": "./src/Products"
}
```

### Shared Dependencies

React, React DOM, and other common dependencies are shared across microfrontends to ensure single instances and reduce bundle size.

### Communication Patterns

1. **Event Bus**: Cross-microfrontend event communication
2. **Custom Events**: DOM events for simple data sharing
3. **Shared State**: Through the shared package utilities

## Deployment

Each microfrontend can be deployed independently:

1. Build the microfrontend: `npm run build --workspace=<package>`
2. Deploy the `dist` folder to your hosting service
3. Update the shell's remote URLs to point to the deployed locations

## Best Practices Implemented

- ✅ Error boundaries with fallback UI
- ✅ Loading states and spinners
- ✅ Consistent design system
- ✅ Shared utilities and components
- ✅ Independent deployment capability
- ✅ Hot module replacement
- ✅ TypeScript support (ready)
- ✅ Modern webpack configuration
- ✅ Environment-based configuration

## Contributing

1. Create a new branch for your feature
2. Make changes to the relevant microfrontend
3. Test locally with `npm run dev`
4. Submit a pull request

## License

MIT
