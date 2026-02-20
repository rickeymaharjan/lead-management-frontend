# Lead Management Frontend

A modern lead management application built with Next.js 16, React 19, and TypeScript. This application provides a comprehensive solution for managing leads, clients, contacts, and business relationships with an intuitive dashboard interface.

## Features

- **Lead Management**: Track and manage sales leads through their lifecycle
- **Client & Contact Management**: Organize client information and contact details
- **Company Management**: Maintain company profiles and relationships
- **Meeting Scheduling**: Schedule and track meetings with prospects and clients
- **Reports & Analytics**: Generate insights on lead performance and conversion
- **Access Control**: Role-based permissions and user management
- **Responsive Design**: Modern UI built with shadcn/ui and Tailwind CSS
- **Authentication**: Secure login, signup, and password reset functionality

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Frontend**: React 19, TypeScript
- **State Management**: Zustand + React Query
- **UI Components**: Radix UI + shadcn/ui
- **Styling**: Tailwind CSS
- **Data Grid**: AG Grid
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd lead-management-frontend
```

2. Install dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Start the development server
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── (auth)/             # Authentication pages
│   ├── (lead-management)/  # Core lead management features
│   ├── (maintenance)/      # Admin and maintenance pages
│   ├── meetings/           # Meeting management
│   └── reports/            # Analytics and reporting
├── components/             # Reusable UI components
│   ├── layouts/            # Layout components
│   ├── sidebar/            # Navigation components
│   ├── tables/             # Data table components
│   └── ui/                 # shadcn/ui components
├── features/               # Feature-based modules
│   ├── auth/               # Authentication logic
│   ├── client/             # Client management
│   ├── company/            # Company management
│   ├── lead/               # Lead management
│   └── meeting/            # Meeting functionality
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── providers/              # React context providers
├── store/                  # Zustand state management
└── types/                  # TypeScript type definitions
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## UI Components

This project uses [shadcn/ui](https://ui.shadcn.com/) for consistent, accessible UI components built on top of Radix UI primitives.

## Data Management

- **React Query**: Server state management and caching
- **Zustand**: Client-side state management
- **AG Grid**: Advanced data tables with sorting, filtering, and pagination

## Authentication & Authorization

The application includes a complete authentication system with:
- User login
- Password reset functionality through mail
- Role-based access control
- Protected routes
