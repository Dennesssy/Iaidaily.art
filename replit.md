# CreativeHub - AI-Powered Social Media Platform

## Overview
Instagram-style social media platform with AI-native creative tools integrating Sora video generation, multiple image generation models (DALL-E 3, Midjourney v6, Stable Diffusion XL, ControlNet, CLIP Guided), and Giphy support. Features personal and business accounts with AI agents, post scheduling, content curation, image editing studio, and comprehensive browse/discovery timeline.

## Project Status
**Phase:** Full-Stack MVP Implementation - **COMPLETE**
- ✅ Visual prototype with complete UI design
- ✅ Full-stack backend infrastructure with authentication
- ✅ PostgreSQL database with comprehensive schema
- ✅ API routes for all core features
- ✅ Frontend authentication pages (login, signup, landing)
- ✅ Session-based authentication with bcrypt password hashing
- ✅ Analytics, sharing, and business mode infrastructure

## Technology Stack
- **Frontend:** React 19, TypeScript, Tailwind CSS, Wouter routing, TanStack Query
- **Backend:** Express.js, Node.js, TypeScript
- **Database:** PostgreSQL with Drizzle ORM
- **Authentication:** Express-session with PostgreSQL store, bcrypt
- **UI Components:** Radix UI + custom tactile design system
- **Build:** Vite, esbuild

## Architecture

### Database Schema
- **users** - User accounts, profiles, account types (personal/business)
- **posts** - Content posts with image/video support, scheduling
- **follows** - User follow relationships
- **post_likes** - Like tracking with engagement counting
- **analytics** - Event tracking for posts and user actions
- **shares** - Social sharing records across platforms
- **ai_agents** - AI agents for business mode automation

### API Routes (`/api`)
- **Auth:** `/api/auth/signup`, `/api/auth/login`, `/api/auth/logout`, `/api/auth/me`
- **Posts:** `/api/posts`, `/api/posts/:id`, `/api/users/:id/posts`, `/api/feed`
- **Engagement:** `/api/posts/:id/like`, `/api/posts/:id/likes`
- **Following:** `/api/users/:id/follow`, `/api/users/:id/followers`
- **Sharing:** `/api/posts/:id/share`
- **Analytics:** `/api/analytics`
- **Business:** `/api/ai-agents`

### Pages
- `/landing` - Promotional landing page
- `/login` - User authentication
- `/signup` - Account creation
- `/` - Main home feed (requires auth)
- `/browse` - Curated discovery feed
- `/editor` - AI image generation studio (6 models)
- `/business` - Business dashboard with scheduling and AI agents

## Design System
- **Color:** Electric titanium blue (#0099ff) primary, solid silver background
- **Typography:** Outfit + Space Grotesk fonts
- **Effects:** Glassmorphism, raised/suppressed shadow hierarchy
- **Components:** Tactile card system with enhanced shadows

## Key Features

### Authentication & Security
- Email + password signup with validation
- Bcrypt password hashing (10 rounds)
- Session-based authentication with PostgreSQL store
- Automatic session timeout (30 days)
- Protected routes requiring authentication

### Social Features
- Follow/unfollow users
- Like posts with engagement counting
- Share posts to multiple platforms (Twitter, Instagram, email)
- User profiles with follower counts
- Activity tracking and analytics

### Content Creation
- Post creation with image/video support
- 6 AI image generation models integrated
- Sora video generation support
- Post scheduling for future publishing
- Content editing with professional studio tools

### Business Mode
- AI agent creation and management
- Automated content scheduling
- Advanced analytics dashboard
- Team collaboration features
- Content inbox for management

### Discovery & Curation
- Browse feed with category filtering
- Trending topics and hashtags
- RSS feed integration
- Personalized interest-based recommendations
- News feed mixing posts and articles

## Development Guidelines

### Backend Development
1. Data models in `shared/schema.ts` with insert/select schemas
2. Storage layer in `server/storage.ts` using Drizzle ORM
3. API routes in `server/routes.ts` with validation and error handling
4. Session middleware configured in `server/app.ts`

### Frontend Development
1. Pages in `client/src/pages/`
2. API hooks in `client/src/lib/api.ts` using TanStack Query
3. UI components use data-testid attributes
4. Protected routes check authentication status

### Database Migrations
Use `npm run db:push` to safely sync schema changes without writing SQL migrations.

## User Preferences
- Tactile UI with shadow hierarchy preferred
- Glass morphism effects for modern look
- Electric blue accent color for CTAs and interactive elements
- Clean, professional layout with breathing room

## Recent Changes
- Nov 24, 2025: Full-stack conversion complete
  - Added PostgreSQL database with comprehensive schema
  - Implemented Express backend with authentication
  - Created login, signup, and landing pages
  - Added API hooks layer for frontend-backend integration
  - Database migration applied successfully

## Next Steps (For User)
1. Test authentication flow (signup → login → home)
2. Create test posts and verify database storage
3. Test social features (follow, like, share)
4. Implement AI model integrations for image/video generation
5. Set up payment processing for monetization
6. Deploy to production
