# Connex Frontend

A React.js dashboard application for project management and team collaboration.

## Features

- **Dashboard**: Overview of projects, task progress, and recent actions
- **Project Management**: View and manage projects with task lists
- **Meetings**: Schedule and join meetings with ongoing/upcoming/history views
- **Task Management**: Track assigned and completed tasks
- **Member Directory**: Browse team members and their profiles
- **Timeline**: View project activities and milestones
- **Authentication**: Login/Register system with mock backend

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Demo Credentials

You can use these demo accounts to test the application:

**Manager Account:**
- Email: `john@example.com`
- Password: `password123`

**Member Account:**
- Email: `jane@example.com`
- Password: `password123`

Or register a new account with any email and password.

## Dependencies

- **React** - UI library
- **React DOM** - React rendering
- **React Scripts** - Build tools and development server
- **Tailwind CSS** - Utility-first CSS framework

## File Structure

```
├── public/
│   └── index.html          # Main HTML file
├── src/
│   ├── components/         # Reusable components
│   │   ├── Auth.jsx       # Authentication wrapper
│   │   ├── Login.jsx      # Login form
│   │   ├── Register.jsx   # Registration form
│   │   ├── Sidebar.jsx    # Navigation sidebar
│   │   └── TopBar.jsx     # Top navigation bar
│   ├── views/             # Page components
│   │   ├── Home.jsx       # Dashboard
│   │   ├── Work.jsx       # Projects view
│   │   ├── Meetings.jsx   # Meetings management
│   │   ├── Actions.jsx    # Tasks view
│   │   ├── Members.jsx    # Member directory
│   │   ├── Tasks.jsx      # Task management
│   │   └── Timeline.jsx   # Activity timeline
│   ├── services/          # API services
│   │   └── authService.js # Authentication service
│   ├── data/              # Mock data
│   │   └── dummyData.js   # Sample data for demo
│   ├── App.jsx            # Main app component
│   ├── index.js           # App entry point
│   └── index.css          # Global styles
├── package.json           # Dependencies and scripts
├── tailwind.config.js     # Tailwind configuration
└── postcss.config.js      # PostCSS configuration
```

## Notes

- This is a frontend-only demo application
- Authentication uses mock data stored in localStorage
- All data is static and resets on page refresh
- No backend server required to run this application 