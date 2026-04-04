# Path Finder Frontend

A modern React + Vite + Tailwind CSS frontend for the Path Finder career recommendation system.

## 🚀 Features

- **Vite**: Ultra-fast build tool and dev server
- **React 18**: Latest React with hooks support
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Axios**: HTTP client for API calls
- **Lucide React**: Beautiful icon library

## 📁 Project Structure

```
frontend/
├── index.html                 # Main HTML entry point
├── package.json              # Dependencies and scripts
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
├── .env.local               # Environment variables
└── src/
    ├── main.jsx             # React entry point
    ├── App.jsx              # Root app component
    ├── index.css            # Global styles + Tailwind
    ├── api/
    │   └── axios.js         # Axios instance with interceptors
    ├── services/
    │   ├── authService.js       # Auth API calls
    │   ├── careerService.js     # Career API calls
    │   ├── profileService.js    # Profile API calls
    │   ├── dashboardService.js  # Dashboard API calls
    │   ├── progressService.js   # Progress API calls
    │   └── taskService.js       # Task API calls
    ├── context/
    │   └── AuthContext.jsx      # Authentication context
    ├── hooks/
    │   └── useAuth.js           # Auth hook
    ├── components/
    │   ├── Header.jsx           # Navigation header
    │   ├── Footer.jsx           # Footer component
    │   └── PrivateRoute.jsx     # Protected routes
    └── pages/
        ├── HomePage.jsx         # Home landing page
        ├── LoginPage.jsx        # Login page
        ├── SignupPage.jsx       # Signup page
        ├── DashboardPage.jsx    # User dashboard
        ├── ExplorePage.jsx      # Explore careers
        ├── RoadmapPage.jsx      # Learning roadmap
        └── ProfilePage.jsx      # User profile
```

## 🔗 Backend Routes Integration

The frontend connects to all backend routes:

### Authentication Routes
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Career Routes
- `GET /api/careers` - Get all careers

### Career Recommendation Routes
- `POST /api/recommend-career` - Get career recommendations based on skills

### Skill Gap Routes
- `POST /api/skill-gap` - Analyze skill gap for a career

### Roadmap Routes
- `POST /api/generate-roadmap` - Generate AI learning roadmap

### Profile Routes
- `GET /api/profile` - Get user profile
- `PUT /api/profile/skills` - Update user skills
- `PUT /api/profile/interests` - Update user interests
- `PUT /api/profile/career-goal` - Update career goal

### Dashboard Routes
- `GET /api/dashboard` - Get dashboard data

### Progress Routes
- `POST /api/progress/update` - Update progress
- `GET /api/progress/:career` - Get progress for a career

### Task Routes
- `GET /api/tasks/today` - Get today's tasks
- `GET /api/tasks/upcoming` - Get upcoming tasks
- `GET /api/tasks/career/:career` - Get tasks by career
- `GET /api/tasks/completed` - Get completed tasks
- `GET /api/tasks/stats` - Get task statistics

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ and npm/yarn
- Backend server running on `http://localhost:5000`

### Installation

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file (already created with default values):
```
VITE_API_URL=http://localhost:5000/api
```

### Development

Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 📄 Pages Overview

### 1. **Home Page** (`/`)
- Landing page with hero section
- Feature highlights
- Call-to-action buttons

### 2. **Authentication**
- **Login** (`/login`) - User login
- **Signup** (`/signup`) - New user registration

### 3. **Dashboard** (`/dashboard`)
- Shows user's current career goal
- Displays skills learned count
- Shows overall progress percentage
- Lists today's tasks

### 4. **Explore** (`/explore`)
- Browse all available careers
- Search and filter by domain
- View career details (salary, difficulty, required skills)
- Navigate to roadmap for any career

### 5. **Roadmap** (`/roadmap?career=CareerName`)
- AI-generated learning path
- Shows learning phases with steps
- Displays topics and resources for each phase
- Estimated completion dates
- Select user level (Beginner/Intermediate/Advanced)

### 6. **Profile** (`/profile`)
- View and edit user profile
- Manage skills and interests
- Set career goal
- Analyze skill gap for target career
- Get career recommendations based on skills

## 🎨 Styling

The frontend uses **Tailwind CSS** for styling with custom color scheme:
- `--primary-color`: #667eea (Purple-blue)
- `--secondary-color`: #764ba2 (Deep purple)
- `--success-color`: #06c755 (Green)
- `--warning-color`: #ffc107 (Yellow)

Custom CSS classes:
- `.btn-primary` - Primary button
- `.btn-secondary` - Secondary button
- `.card` - Card component
- `.input-field` - Input styling

## 🔐 Authentication

- JWT token stored in localStorage
- Automatic token attachment to API requests
- Auto-logout on 401 unauthorized response
- Protected routes with `PrivateRoute` component

## 🛠️ Key Features

1. **Responsive Design** - Works on mobile, tablet, and desktop
2. **Real-time Search** - Filter careers by name or domain
3. **Skill Analysis** - Calculate skill gaps and recommendations
4. **Progress Tracking** - Monitor learning progress
5. **Task Management** - View daily and upcoming tasks
6. **AI Roadmaps** - AI-generated learning paths with resources

## 📦 Dependencies

- **react**: UI library
- **react-dom**: React rendering
- **react-router-dom**: Routing
- **axios**: HTTP requests
- **tailwindcss**: CSS framework
- **lucide-react**: Icons
- **recharts**: Charts (for future enhancements)

## 📝 Environment Variables

Create a `.env.local` file in the frontend directory:

```env
# Backend API URL
VITE_API_URL=http://localhost:5000/api
```

## 🤝 Contributing

1. Create a new branch for features
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📞 Support

For issues or questions, please contact the development team or create an issue in the repository.

---

**Path Finder** - Your Career Journey Starts Here! 🚀
