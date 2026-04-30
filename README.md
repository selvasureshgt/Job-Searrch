# JobScout

A full-stack job search web application built with a modern React (Vite) frontend and a Node.js/Express backend, using PostgreSQL via Prisma ORM for data persistence and the RapidAPI JSearch API for real-time job listings.

## Features

- **JWT Authentication:** Secure user registration, login, and protected routes.
- **RESTful API:** Robust Express backend with Model-View-Controller (MVC) architecture.
- **External API Integration:** Real-time job queries utilizing JSearch API from RapidAPI.
- **Performance Optimized:** API responses are cached briefly using `node-cache` to save RapidAPI quota and ensure rapid searches.
- **Database:** PostgreSQL integration streamlined through Prisma ORM schemas.
- **Premium Aesthetics:** Fully responsive UI with custom plain CSS, flexbox/grid layouts, micro-animations, and skeleton loading screens.
- **User Dashboard & Profile:** Tracks user search history and bookmark count.
- **Bookmarking:** Users can securely save jobs to their library and track previously found opportunities.

## Tech Stack

**Frontend:** React (Routing with v6), Vite, Axios, lucide-react (icons), Pure CSS.
**Backend:** Node.js, Express, Prisma ORM, PostgreSQL, bcryptjs, jsonwebtoken, node-cache.

## Project Structure

This project is separated into two main directories:
- `/jobscout-frontend` - React Application
- `/jobscout-backend` - Node.js Express API

## Setup Instructions

### 1. Database & APIs Required
- **PostgreSQL Database:** Have a PostgreSQL instance running locally or hosted online (e.g., Supabase, Heroku, etc.).
- **RapidAPI JSearch Key:** Subscribe to the [JSearch API on RapidAPI](https://rapidapi.com/letscrape-6bRBa3QG1q/api/jsearch) and grab your API Key.

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd jobscout-backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Copy `.env.example` to `.env` and fill in your values:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/jobscout?schema=public"
   JWT_SECRET="your_custom_jwt_secret"
   PORT=5000
   RAPIDAPI_KEY="your_jsearch_rapidapi_key"
   ```
4. Initialize the Database Schema (Prisma DB Push):
   ```bash
   npx prisma db push
   ```
   *(Alternatively, use `npx prisma migrate dev` to track migrations).*
5. Start the backend developer server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd jobscout-frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Copy `.env.example` to `.env` and configure the backend URL if changed:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the frontend developer server:
   ```bash
   npm run dev
   ```

## Development Design Decisions
- **Vanilla CSS:** I purposely avoided utility UI frameworks (like Bootstrap/Tailwind) to manually develop dynamic, custom CSS modules establishing strong CSS architecture capability (glassmorphism headers, flexbox/grid, animations) suitable for portfolio display.
- **Caching:** The inclusion of `node-cache` in the backend protects RapidAPI quotas and eliminates redundant calls for identical job queries within a set timeframe.
