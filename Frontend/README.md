# UKWAY Frontend

A modern Next.js frontend application for UKWAY, a leading study abroad agency and education consultant in Bangladesh. This platform helps students discover and apply for UK courses and scholarships.

## Overview

UKWAY is dedicated to assisting students in achieving their dream of studying overseas. The frontend provides an intuitive interface for searching courses, exploring universities, reading blogs, and accessing various study abroad services.

## Features

- **Course Search**: Advanced search functionality for UK courses and scholarships
- **University Listings**: Comprehensive information about UK universities
- **Blog Section**: Educational content and study abroad tips
- **Application Support**: Guidance for applying to study programs
- **Country-Specific Pages**: Dedicated pages for studying in UK, USA, Canada, Australia
- **Contact and Support**: Multiple ways to get in touch with consultants
- **Responsive Design**: Mobile-friendly interface using Tailwind CSS

## Tech Stack

- **Framework**: Next.js 13.5.4 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Libraries**:
  - Ant Design
  - Material-UI
  - Headless UI
  - Heroicons
- **State Management**: React Context API
- **HTTP Client**: Axios with SWR for data fetching
- **Forms**: React Hook Form
- **Animations**: Framer Motion
- **Rich Text Editor**: React Quill, Draft.js
- **Carousels**: React Slick
- **Video Modals**: React Modal Video
- **Notifications**: React Toastify
- **SEO**: Next.js built-in SEO features

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- MongoDB (install from https://www.mongodb.com/try/download/community)
- pnpm (recommended) or npm/yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ukway-frontend-main
```

2. Install dependencies:
```bash
pnpm install
```

3. Create environment file:
```bash
cp .env.example .env.local
```

## Backend Setup

The frontend connects to a backend API built with Express.js and MongoDB. A sample backend is included in the `backend/` directory.

### Running the Backend

1. Ensure MongoDB is installed and running locally
2. Navigate to the backend directory:
```bash
cd backend
npm install
npm run dev
```

The backend will run on `http://localhost:4000/api`

### Environment Variables

Create `.env.local` in the root directory:
```
NEXT_PUBLIC_BACKEND_URL=http://localhost:4000/api
```

For production, the backend is hosted at `https://ukwayec.co.uk/api`
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Docker Deployment

The application includes Docker support for easy deployment:

```bash
docker-compose up --build
```

The application will be available at `.

## Project Structure

```
src/
├── api/              # API integration files
├── app/              # Next.js app router pages
├── components/       # Reusable React components
├── contexts/         # React context providers
├── lib/              # Utility libraries
└── utils/            # Helper functions
```

## Environment Variables

- `NEXT_PUBLIC_BACKEND_URL`: URL of the backend API

## Build and Deployment

### Build for Production

```bash
pnpm build
pnpm start
```

### Lint

```bash
pnpm lint
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is private and proprietary to UKWAY.
