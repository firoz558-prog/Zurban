# Overview

Z-Urban Fashions is a React-based e-commerce application for children's clothing. The application features a colorful, kid-friendly interface with product browsing capabilities across different categories (boys, girls, babies, toddlers). It's built as a full-stack application with an Express.js backend and a React frontend using modern technologies like Drizzle ORM for database management and shadcn/ui for the component library.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom kid-friendly color palette and design tokens
- **Forms**: React Hook Form with Zod validation resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with structured error handling and logging
- **Data Storage**: In-memory storage implementation with interface for easy database integration
- **Development**: Hot module replacement via Vite integration in development mode

## Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Product-focused schema with support for categories, pricing, and product flags
- **Migration**: Drizzle Kit for schema migrations and database management
- **Connection**: Neon Database serverless driver for PostgreSQL connections

## Component Architecture
- **Design System**: Comprehensive UI component library with consistent theming
- **Layout Components**: Reusable header, footer, hero, and content sections
- **Product Components**: Specialized product cards and grid layouts with filtering
- **Form Components**: Newsletter subscription and interactive elements
- **Accessibility**: Built-in accessibility features through Radix UI primitives

## Development Workflow
- **Type Safety**: Full TypeScript coverage across frontend, backend, and shared schemas
- **Code Quality**: Consistent code organization with path aliases and barrel exports
- **Hot Reload**: Vite development server with Express.js middleware integration
- **Build Process**: Separate client and server builds with optimized production output

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database for production data storage
- **Drizzle ORM**: Type-safe database operations and schema management

## UI and Design
- **Radix UI**: Headless UI primitives for accessible component foundation
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Icon library for consistent iconography
- **React Icons**: Additional icon sets for social media and branding

## Development Tools
- **Vite**: Frontend build tool and development server
- **TanStack Query**: Data fetching and caching library
- **Wouter**: Minimal routing library for React
- **React Hook Form**: Form state management and validation
- **Zod**: Schema validation for type-safe data handling

## Image and Media
- **Unsplash**: External image service for product photography
- **Google Fonts**: Web fonts for typography (Inter, Architects Daughter, DM Sans)

## Deployment and Hosting
- **Replit**: Development environment with integrated deployment
- **ESBuild**: Server-side bundling for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration