# AI Website Builder

A full-stack MERN application that uses Google Gemini AI to generate complete websites from natural language descriptions.

## Features

- 🎨 **Beautiful Landing Page** - Modern, professional design
- 🔐 **JWT Authentication** - Secure user registration and login
- 📊 **Dashboard** - Manage all your AI-generated projects
- 🤖 **AI Website Generation** - Powered by Google Gemini API
- 👁️ **Live Preview** - View generated websites instantly
- 💻 **Code View** - See the generated HTML source code
- 🚀 **Docker Support** - Easy deployment with Docker Compose

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, MongoDB, JWT
- **AI**: Google Gemini API
- **Database**: MongoDB
- **Containerization**: Docker & Docker Compose

## Prerequisites

- Docker and Docker Compose installed
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd AI-Website-builder
   ```

2. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and configure your environment variables:
   ```
   MONGO_URL=mongodb://mongo:27100/mydb
   GEMINI_API=your-gemini-api-key-here
   JWT_SECRET=your-secret-key-change-this-in-production
   NEXT_PUBLIC_BACKEND_URL=http://localhost:5100
   ```
   
   **Important**: 
   - `MONGO_URL` is required for MongoDB connection
   - `GEMINI_API` is required for AI website generation
   - `NEXT_PUBLIC_BACKEND_URL` is used by the frontend to connect to the backend API

3. **Start the application**
   ```bash
   docker-compose up --build
   ```

4. **Access the application**
   - Frontend: http://localhost:3100
   - Backend API: http://localhost:5100
   - MongoDB: localhost:27100

## Usage

1. **Register/Login**: Create an account or sign in
2. **Create Project**: Click "New Project" in the dashboard
3. **Describe Website**: Enter a detailed description (e.g., "Make me a website for my coffee shop")
4. **Generate**: Click "Generate Website" and wait for AI to create your site
5. **Preview**: View your generated website in the preview mode
6. **Code**: Switch to code view to see the HTML source

## Project Structure

```
AI-Website-builder/
├── backend/
│   ├── config/          # Database configuration
│   ├── middleware/      # Auth middleware
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── services/        # Gemini AI service
│   └── server.js        # Express server
├── frontend/
│   ├── app/             # Next.js app directory
│   │   ├── dashboard/   # Dashboard pages
│   │   ├── demo/        # Demo/preview pages
│   │   ├── login/       # Login page
│   │   └── register/    # Register page
│   ├── components/      # React components
│   ├── context/         # React context (Auth)
│   └── lib/             # Utilities (API client)
└── docker-compose.yaml  # Docker configuration
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - Get all user projects
- `GET /api/projects/:slug` - Get single project
- `POST /api/projects` - Create new project
- `DELETE /api/projects/:id` - Delete project

## Development

To run in development mode:

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (in another terminal)
cd frontend
npm install
npm run dev
```

## Environment Variables

### Required
- `MONGO_URL` - MongoDB connection string (required)
- `GEMINI_API` - Google Gemini API key (required for AI generation)

### Optional
- `JWT_SECRET` - Secret key for JWT tokens (defaults to a placeholder)
- `NEXT_PUBLIC_BACKEND_URL` - Backend API URL for frontend (defaults to http://localhost:5100)

## Notes

- `MONGO_URL` must be set for the backend to connect to MongoDB
- Make sure to set your `GEMINI_API` environment variable before running
- The application uses JWT tokens for authentication (7-day expiry)
- Generated websites are stored in MongoDB
- Each project has a unique slug for demo URLs
- Frontend uses `NEXT_PUBLIC_BACKEND_URL` to connect to the backend API

## License

MIT

