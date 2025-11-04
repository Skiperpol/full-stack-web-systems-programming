# React SPA Frontend

A modern Single Page Application (SPA) built with React and TypeScript, providing an intuitive user interface for managing products, warehouses, discounts, and clients.

## Project Description

The SPA application provides an intuitive user interface for managing data in the system. It provides full CRUD operations (Create, Read, Update, Delete) for all modules through integration with the Web API.

## Technologies

- **React 19** - UI library
- **TypeScript 5.9** - Typed JavaScript
- **Vite 7** - Modern build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **Radix UI** - Unstyled, fully accessible UI components
- **React Router DOM 7** - Routing in React application
- **TanStack React Table 8** - Advanced data table
- **RxJS 7** - Reactive programming library
- **Lucide React** - Icon library

## Features

### Application Modules

The application consists of four main modules:

1. **Products**
   - Display product list
   - Create new products
   - Edit product prices
   - Delete products

2. **Warehouses**
   - Warehouse management
   - Update warehouse capacity
   - CRUD operations on warehouses

3. **Discounts**
   - Discount management
   - Update discount percentages
   - CRUD operations on discounts
   - Discount preview

4. **Clients**
   - Client management
   - Update contact information
   - CRUD operations on clients

### UI Features

- Responsive design adapted to different screen sizes
- Data tables with sorting and filtering
- Confirmation dialogs for destructive operations
- Forms with validation
- Navigation sidebar
- Loading states and error handling
- Consistent design system with Radix UI and Tailwind CSS

## Project Structure

```
spa/
├── src/
│   ├── components/          # Shared components
│   │   ├── ui/             # UI components (Radix UI)
│   │   ├── layout/         # Layout components
│   │   ├── data-table.tsx  # Data table component
│   │   └── ...
│   ├── modules/            # Functional modules
│   │   ├── product/        # Products module
│   │   ├── warehouse/     # Warehouses module
│   │   ├── discount/       # Discounts module
│   │   └── client/         # Clients module
│   ├── hooks/              # Custom hooks
│   │   ├── useApi.ts       # Hook for API communication
│   │   └── useTableData.ts # Hook for table data management
│   ├── lib/                # Helper libraries
│   ├── types/              # TypeScript types
│   ├── App.tsx             # Main application component
│   └── main.tsx            # Entry point
├── public/                 # Static files
├── package.json            # Dependencies
└── vite.config.ts          # Vite configuration
```

### Module Structure

Each module contains:
```
module/
├── api/              # API client for the module
├── forms/            # Form components
├── pages/            # Main module pages
└── types/            # TypeScript types specific to the module
```

## Installation and Running

### Requirements
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Configuration

Make sure the Web API is running and accessible. By default, the application connects to:
- Development: `http://localhost:3000/api`
- Production: configure via environment variables or build-time configuration

#### Environment Variables

Create a `.env` file in the `frontend/spa/` directory with the following variables:

```env
# Web API base URL (NestJS)
VITE_API_BASE_URL=http://localhost:3000/api

# Django SSR API base URL (for discount preview)
# Example for development: http://localhost:8000
# Example for production: http://your-server-ip:8000
VITE_SSR_API_BASE_URL=http://localhost:8000
```

**Note:** In Vite, environment variables must be prefixed with `VITE_` to be accessible in the client-side code.

The application also supports integration with the Django SSR app for discount preview:
- SSR App endpoints for discount preview and CSS assets

### Running

```bash
# Development mode
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

The application will be available at: `http://localhost:5173` (default Vite port)

## NPM Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Build application to `dist` folder |
| `npm run preview` | Preview built application |
| `npm run lint` | Check code with ESLint |

## Routing

The application uses React Router DOM for route management:

- `/products` - Products page
- `/warehouses` - Warehouses page
- `/discounts` - Discounts page
- `/clients` - Clients page
- `/discounts-view` - Discounts preview

## UI Components

The application uses components from Radix UI:
- Dialog
- Dropdown Menu
- Avatar
- Separator
- Tooltip
- Label
- Collapsible

Components are styled using Tailwind CSS and are fully accessible.

## API Integration

The application communicates with the Web API through a custom `useApi` hook, which:
- Handles GET, POST, PUT, DELETE requests
- Manages loading and error states
- Automatically refreshes data after operations

### API Usage Example

```typescript
import { useApi } from '@/hooks/useApi';

const { data, loading, error, refetch } = useApi<Product[]>('/api/products');
```

## Build and Deployment

### Production Build

```bash
npm run build
```

Build creates an optimized version of the application in the `dist/` folder.

### Docker

The application includes Docker configuration for easy deployment:

```bash
# Build and run
docker-compose up -d

# View logs
docker-compose logs -f
```

Docker uses Nginx to serve the built application.

## Vite Configuration

The application uses Vite as the build tool. Configuration is in `vite.config.ts`:
- React plugin for JSX/TSX support
- Tailwind CSS plugin
- Path alias `@` for `src` folder

## Styling

The application utilizes:
- **Tailwind CSS 4** - Utility-first CSS framework
- **Tailwind Animate** - Animations for components
- **Radix UI** - Unstyled UI components (styled with Tailwind)

## Accessibility

All Radix UI components are built with accessibility in mind:
- Keyboard navigation
- ARIA attributes
- Focus management
- Screen reader support

## License

This project is licensed under the MIT License.
