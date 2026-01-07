# Vibe - Modern Task Management Application

A modern, full-featured task management web application built with Next.js, TypeScript, and Material-UI. This project showcases a clean, responsive design with drag-and-drop functionality, and a modular architecture.

## 🚀 Features

### Core Functionality
- **Interactive Task Manager**: Create, manage, and organize tasks with title and description
- **Drag & Drop**: Reorder tasks using intuitive drag-and-drop functionality powered by `@dnd-kit`
- **Task Filtering**: Filter tasks by status (All, Active, Completed)
- **Task Completion**: Mark tasks as complete/incomplete with visual feedback
- **Form validation handling**: Real-time validation with clear error messages to guide users while filling out forms
- **Empty State Handling**: User-friendly "No items" message when no tasks are available


### User Interface
- **Material-UI Design**: Built entirely with Material-UI (MUI) for a modern, consistent design system
- **Fully Responsive**: Optimized for all screen sizes - mobile, tablet, and desktop
- **Custom Typography**: Integrated Lahzeh font family with multiple weights

### Layout System
- **Main Layout**: 
  - Responsive navigation bar with logo, menu items (Home, About, Support), and user profile menu
  - Fixed footer with links, copyright, and version information
  - Optimized spacing to accommodate fixed footer
- **Admin Layout**: 
  - Dedicated admin interface with collapsible sidebar
  - Responsive sidebar that hides on mobile devices
  - Clean, organized layout for administrative tasks

### Authentication & API
- **Cookie-based Authentication**: Secure token management using `js-cookie` and `react-cookie`
- **HTTP Client**: Axios-based API client with automatic token injection
- **Request Interceptors**: Automatic authorization header injection
- **Response Interceptors**: Automatic token expiration handling (401 responses)

### Developer Experience
- **TypeScript**: Full type safety throughout the application
- **Modular Architecture**: Well-organized folder structure with separation of concerns
- **Reusable Components**: Shared UI components (Button, Input, Pagination, Popup)
- **Service Layer**: Organized API services for different features
- **Interface Definitions**: Centralized TypeScript interfaces
- **ESLint**: Code quality and consistency with ESLint
- **Turbopack**: Fast development builds with Next.js Turbopack

### Customization
- **Theme Support**: Material-UI theme system ready for customization
- **Component Library**: Custom shared components for consistent UI
- **404 Page**: Custom 404 error page with engaging design

## 🛠️ Tech Stack

- **Framework**: Next.js 16 with Pages Router
- **Language**: TypeScript 5
- **UI Library**: Material-UI (MUI) v7
- **Styling**: Emotion (CSS-in-JS)
- **Drag & Drop**: @dnd-kit/core, @dnd-kit/sortable
- **HTTP Client**: Axios
- **Cookies**: js-cookie, react-cookie

## 📁 Project Structure

```
vibe-test/
├── assets/              # Static assets and icons
├── hooks/               # Custom React hooks
├── interface/           # TypeScript interfaces
├── layouts/             # Layout components
│   ├── adminLayout/    # Admin-specific layout
│   └── mainLayout/     # Main application layout
│       ├── navbar/     # Navigation bar component
│       └── footer/     # Footer component
├── lib/
│   └── components/     # Reusable UI components
│       ├── shared/     # Shared components
│       └── vibe/       # Feature-specific components
│           └── task-manager/
├── pages/              # Next.js pages
├── public/             # Static files
├── services/           # API services and HTTP client
├── styles/             # Global styles and fonts
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd vibe-test
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables (if needed):
Create a `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build production bundle
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📝 Key Features Documentation

### Task Manager
The Task Manager component (`lib/components/vibe/task-manager/TaskManager.tsx`) provides:
- Add new tasks with title and description
- Toggle task completion status
- Drag and drop to reorder tasks
- Filter by All/Active/Completed
- Form validation handling
- Empty state handling

### Authentication Flow
- Token-based authentication using cookies
- Automatic token injection in API requests
- Token expiration handling

### Responsive Design
- Mobile-first approach
- Breakpoints: xs, sm, md, lg, xl
- Adaptive layouts for all components
- Optimized touch interactions

## 🔧 Configuration

### Environment Variables
- `NEXT_PUBLIC_API_URL` - Backend API base URL (default: `http://localhost:3001/api`)

## 🚢 Deployment

The application can be deployed to various platforms:

### Vercel (Recommended)
```bash
vercel deploy
```

### Docker
A Dockerfile is included for containerized deployment:
```bash
docker build -t vibe-test .
docker run -p 3000:3000 vibe-test
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [Material-UI Documentation](https://mui.com/) - Explore Material-UI components
- [@dnd-kit Documentation](https://docs.dndkit.com/) - Drag and drop functionality
- [TypeScript Documentation](https://www.typescriptlang.org/docs/) - TypeScript reference

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is private and proprietary.
