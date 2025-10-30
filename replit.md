# Atelier Chapeau - Premium Hat Store

## Overview

Atelier Chapeau is a luxury e-commerce platform for premium handcrafted hats. The application showcases a curated collection of artisan hats with an emphasis on editorial-style photography, elegant typography, and a refined user experience inspired by high-end fashion brands like Aesop and Everlane.

The platform features a single-page application with smooth scrolling sections including a hero showcase, filterable product gallery, brand story, craftsmanship details, contact form, and footer. The design prioritizes visual hierarchy, generous whitespace, and premium aesthetics to reflect the quality of the products.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter for lightweight client-side routing. The application is primarily a single-page experience with the home page containing all major sections.

**State Management**: TanStack Query (React Query) for server state management, data fetching, and caching. No global client state management library is used, keeping the architecture simple.

**UI Components**: Radix UI primitives wrapped with custom styling via shadcn/ui component library. This provides accessible, unstyled components that are customized to match the premium brand aesthetic.

**Styling**: Tailwind CSS with a custom design system defined in the configuration. The design uses:
- Custom CSS variables for theming (light mode by default)
- Cormorant Garamond serif font for headlines and brand elements
- Inter sans-serif font for body text and UI elements
- Neutral color palette with custom spacing and border radius scales
- Custom utility classes for elevation effects (`hover-elevate`, `active-elevate-2`)

**Form Handling**: React Hook Form with Zod schema validation for type-safe form submissions (used in contact form).

**Design Rationale**: The component-based architecture with shadcn/ui provides a balance between customization and consistency. Using Tailwind enables rapid styling while maintaining the premium aesthetic through carefully defined design tokens.

### Backend Architecture

**Runtime**: Node.js with Express.js framework, written in TypeScript and compiled with esbuild for production.

**API Design**: RESTful API with the following endpoints:
- `GET /api/products` - Retrieve all products
- `GET /api/products/:id` - Retrieve a single product
- `POST /api/products` - Create a new product
- `GET /api/inquiries` - Retrieve all customer inquiries
- `POST /api/inquiries` - Submit a customer inquiry

**Data Storage**: Currently using in-memory storage (`MemStorage` class) with pre-populated sample data. The architecture includes an `IStorage` interface that abstracts the storage layer, making it easy to swap to a database implementation.

**Schema Validation**: Drizzle-Zod schemas for runtime validation of API requests, ensuring type safety between client and server.

**Development Server**: Custom Vite integration in development mode with middleware for HMR (Hot Module Replacement) and proper error handling.

**Design Rationale**: The Express architecture is straightforward and maintainable. The storage abstraction layer allows the application to start with simple in-memory storage while being prepared for database integration. The TypeScript-first approach ensures type safety across the full stack.

### Database Schema

**ORM**: Drizzle ORM configured for PostgreSQL (via `@neondatabase/serverless` driver).

**Tables**:

1. **products**
   - `id` (varchar, primary key, auto-generated UUID)
   - `name` (text)
   - `category` (text) - Categories include: Fedoras, Wide-Brim, Caps, Seasonal
   - `price` (decimal, precision 10, scale 2)
   - `material` (text) - e.g., "Italian Wool Felt", "Ecuadorian Straw"
   - `description` (text)
   - `features` (text array) - List of product features
   - `imageUrl` (text) - Path to product image

2. **inquiries**
   - `id` (varchar, primary key, auto-generated UUID)
   - `name` (text)
   - `email` (text)
   - `message` (text)

**Design Rationale**: The schema is intentionally simple, focusing on core product display and customer communication. The product model uses text arrays for features to maintain flexibility. Prices are stored as decimals for precision. The schema is designed to be extended with additional tables (orders, customers, etc.) as the platform grows.

**Note**: While the Drizzle configuration points to PostgreSQL, the current implementation uses in-memory storage. Database migrations are prepared but not yet applied to a live database.

## External Dependencies

### Core Framework Dependencies
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Express.js** - Backend HTTP server
- **TypeScript** - Type safety across the stack

### Database & ORM
- **Drizzle ORM** (`drizzle-orm`, `drizzle-kit`) - Type-safe SQL ORM
- **@neondatabase/serverless** - PostgreSQL driver for serverless environments
- **connect-pg-simple** - PostgreSQL session store for Express

### UI Component Libraries
- **Radix UI** - Accessible, unstyled component primitives (accordion, dialog, dropdown, select, etc.)
- **shadcn/ui** - Pre-styled Radix components with Tailwind CSS
- **Lucide React** - Icon library
- **embla-carousel-react** - Carousel/slider component

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **class-variance-authority** - Variant-based component styling
- **tailwind-merge** & **clsx** - Utility for merging Tailwind classes

### Data Fetching & Forms
- **TanStack Query** - Server state management and data fetching
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **@hookform/resolvers** - Zod integration for React Hook Form

### Utilities
- **date-fns** - Date manipulation
- **wouter** - Lightweight client-side routing
- **nanoid** - Unique ID generation

### Development Tools
- **tsx** - TypeScript execution for development
- **esbuild** - Fast JavaScript bundler for production builds
- **@replit/vite-plugin-runtime-error-modal** - Error overlay for Replit
- **@replit/vite-plugin-cartographer** - Replit integration (dev only)
- **@replit/vite-plugin-dev-banner** - Dev environment banner (dev only)

### Font Resources
- **Google Fonts** - Cormorant Garamond (serif) and Inter (sans-serif) loaded via CDN

### Asset Storage
Images are stored in the `attached_assets/generated_images/` directory and referenced in the product data. The application uses local asset paths resolved through Vite's alias configuration.