// Users data
export const users = [
  {
    id: 1,
    name: 'John Doe',
    role: 'Senior Software Engineer',
    department: 'Engineering',
    contact: {
      email: 'john.doe@company.com',
      discord: 'john_doe#1234',
      linkedin: 'linkedin.com/in/johndoe',
      phone: '+1 (555) 123-4567'
    }
  },
  {
    id: 2,
    name: 'Sarah Smith',
    role: 'Product Manager',
    department: 'Product',
    contact: {
      email: 'sarah.smith@company.com',
      discord: 'sarah_smith#5678',
      linkedin: 'linkedin.com/in/sarahsmith',
      phone: '+1 (555) 234-5678'
    }
  },
  {
    id: 3,
    name: 'Mike Johnson',
    role: 'Frontend Developer',
    department: 'Engineering',
    contact: {
      email: 'mike.johnson@company.com',
      discord: 'mike_johnson#9012',
      linkedin: 'linkedin.com/in/mikejohnson',
      phone: '+1 (555) 345-6789'
    }
  },
  {
    id: 4,
    name: 'Emma Wilson',
    role: 'UI/UX Designer',
    department: 'Design',
    contact: {
      email: 'emma.wilson@company.com',
      discord: 'emma_wilson#3456',
      linkedin: 'linkedin.com/in/emmawilson',
      phone: '+1 (555) 456-7890'
    }
  },
  {
    id: 5,
    name: 'Alex Brown',
    role: 'Backend Developer',
    department: 'Engineering',
    contact: {
      email: 'alex.brown@company.com',
      discord: 'alex_brown#7890',
      linkedin: 'linkedin.com/in/alexbrown',
      phone: '+1 (555) 567-8901'
    }
  },
  {
    id: 6,
    name: 'David Lee',
    role: 'DevOps Engineer',
    department: 'Engineering',
    contact: {
      email: 'david.lee@company.com',
      discord: 'david_lee#2345',
      linkedin: 'linkedin.com/in/davidlee',
      phone: '+1 (555) 678-9012'
    }
  },
  {
    id: 7,
    name: 'Lisa Chen',
    role: 'Marketing Specialist',
    department: 'Marketing',
    contact: {
      email: 'lisa.chen@company.com',
      discord: 'lisa_chen#6789',
      linkedin: 'linkedin.com/in/lisachen',
      phone: '+1 (555) 789-0123'
    }
  },
  {
    id: 8,
    name: 'Tom Anderson',
    role: 'QA Engineer',
    department: 'Engineering',
    contact: {
      email: 'tom.anderson@company.com',
      discord: 'tom_anderson#0123',
      linkedin: 'linkedin.com/in/tomanderson',
      phone: '+1 (555) 890-1234'
    }
  }
];

// Projects data
export const projects = [
  {
    id: 1,
    name: 'E-commerce Platform',
    members: [1, 2, 5, 6, 8], // User IDs
    tasks: [1, 2, 3, 4, 5], // Task IDs
    description: 'Building a modern e-commerce platform with React and Node.js',
    status: 'In Progress',
    startDate: '2024-01-15',
    endDate: '2024-06-30',
    budget: 50000,
    priority: 'High'
  },
  {
    id: 2,
    name: 'Mobile App Development',
    members: [2, 3, 4, 8], // User IDs
    tasks: [6, 7, 8, 9], // Task IDs
    description: 'Cross-platform mobile app for iOS and Android',
    status: 'Planning',
    startDate: '2024-02-01',
    endDate: '2024-08-31',
    budget: 75000,
    priority: 'Medium'
  },
  {
    id: 3,
    name: 'Website Redesign',
    members: [3, 4, 7], // User IDs
    tasks: [10, 11, 12], // Task IDs
    description: 'Complete redesign of company website with modern UI/UX',
    status: 'Completed',
    startDate: '2024-01-01',
    endDate: '2024-03-15',
    budget: 25000,
    priority: 'Low'
  },
  {
    id: 4,
    name: 'API Integration',
    members: [1, 5, 6], // User IDs
    tasks: [13, 14, 15], // Task IDs
    description: 'Integrating third-party APIs for payment processing',
    status: 'In Progress',
    startDate: '2024-02-10',
    endDate: '2024-05-31',
    budget: 35000,
    priority: 'High'
  },
  {
    id: 5,
    name: 'Data Analytics Dashboard',
    members: [2, 5, 7], // User IDs
    tasks: [16, 17, 18], // Task IDs
    description: 'Real-time analytics dashboard for business insights',
    status: 'Planning',
    startDate: '2024-03-01',
    endDate: '2024-07-31',
    budget: 40000,
    priority: 'Medium'
  }
];

// Tasks data
export const tasks = [
  {
    id: 1,
    name: 'Design user authentication system',
    deadline: '2024-02-20',
    status: 'In Progress',
    assignedTo: 1, // User ID
    relatedDocs: [
      { name: 'Auth System Design.pdf', url: '/docs/auth-design.pdf' },
      { name: 'Security Requirements.docx', url: '/docs/security-req.docx' }
    ],
    priority: 'High',
    description: 'Implement OAuth 2.0 authentication with JWT tokens',
    projectId: 1
  },
  {
    id: 2,
    name: 'Implement payment gateway integration',
    deadline: '2024-02-25',
    status: 'Pending',
    assignedTo: 5, // User ID
    relatedDocs: [
      { name: 'Stripe API Documentation.pdf', url: '/docs/stripe-api.pdf' },
      { name: 'Payment Flow Diagram.png', url: '/docs/payment-flow.png' }
    ],
    priority: 'High',
    description: 'Integrate Stripe payment processing with webhook handling',
    projectId: 1
  },
  {
    id: 3,
    name: 'Create product catalog API',
    deadline: '2024-02-28',
    status: 'In Progress',
    assignedTo: 1, // User ID
    relatedDocs: [
      { name: 'API Specification.md', url: '/docs/api-spec.md' },
      { name: 'Database Schema.sql', url: '/docs/db-schema.sql' }
    ],
    priority: 'Medium',
    description: 'Build RESTful API for product management and search',
    projectId: 1
  },
  {
    id: 4,
    name: 'Setup React Native environment',
    deadline: '2024-02-22',
    status: 'Completed',
    assignedTo: 3, // User ID
    relatedDocs: [
      { name: 'React Native Setup Guide.md', url: '/docs/rn-setup.md' },
      { name: 'Development Environment.pdf', url: '/docs/dev-env.pdf' }
    ],
    priority: 'Medium',
    description: 'Configure development environment for cross-platform development',
    projectId: 2
  },
  {
    id: 5,
    name: 'Design app navigation structure',
    deadline: '2024-03-01',
    status: 'Pending',
    assignedTo: 4, // User ID
    relatedDocs: [
      { name: 'Navigation Wireframes.fig', url: '/docs/nav-wireframes.fig' },
      { name: 'User Flow Diagrams.pdf', url: '/docs/user-flows.pdf' }
    ],
    priority: 'Low',
    description: 'Create intuitive navigation structure for mobile app',
    projectId: 2
  },
  {
    id: 6,
    name: 'Research payment API providers',
    deadline: '2024-02-18',
    status: 'In Progress',
    assignedTo: 1, // User ID
    relatedDocs: [
      { name: 'API Comparison.xlsx', url: '/docs/api-comparison.xlsx' },
      { name: 'Provider Analysis.pdf', url: '/docs/provider-analysis.pdf' }
    ],
    priority: 'High',
    description: 'Evaluate different payment service providers for integration',
    projectId: 4
  },
  {
    id: 7,
    name: 'Implement Stripe payment integration',
    deadline: '2024-02-30',
    status: 'Pending',
    assignedTo: 5, // User ID
    relatedDocs: [
      { name: 'Stripe Integration Guide.pdf', url: '/docs/stripe-guide.pdf' },
      { name: 'Webhook Configuration.md', url: '/docs/webhook-config.md' }
    ],
    priority: 'High',
    description: 'Complete Stripe payment integration with error handling',
    projectId: 4
  },
  {
    id: 8,
    name: 'Design new homepage layout',
    deadline: '2024-02-15',
    status: 'Completed',
    assignedTo: 4, // User ID
    relatedDocs: [
      { name: 'Homepage Mockups.fig', url: '/docs/homepage-mockups.fig' },
      { name: 'Design System.pdf', url: '/docs/design-system.pdf' }
    ],
    priority: 'Medium',
    description: 'Create modern and responsive homepage design',
    projectId: 3
  },
  {
    id: 9,
    name: 'Implement responsive design',
    deadline: '2024-02-25',
    status: 'In Progress',
    assignedTo: 3, // User ID
    relatedDocs: [
      { name: 'Responsive Guidelines.md', url: '/docs/responsive-guidelines.md' },
      { name: 'CSS Framework Setup.pdf', url: '/docs/css-framework.pdf' }
    ],
    priority: 'Medium',
    description: 'Ensure website works perfectly on all device sizes',
    projectId: 3
  },
  {
    id: 10,
    name: 'Setup analytics tracking',
    deadline: '2024-03-10',
    status: 'Pending',
    assignedTo: 7, // User ID
    relatedDocs: [
      { name: 'Analytics Requirements.pdf', url: '/docs/analytics-req.pdf' },
      { name: 'Tracking Implementation.md', url: '/docs/tracking-impl.md' }
    ],
    priority: 'Low',
    description: 'Implement Google Analytics and custom event tracking',
    projectId: 3
  }
];

// Meetings data
export const meetings = [
  {
    id: 1,
    name: 'Q4 Planning Session',
    time: '2024-02-15T10:00:00Z',
    type: 'Planning',
    joinedMembers: [1, 2, 3, 4, 5], // User IDs
    duration: 60,
    status: 'Scheduled',
    description: 'Quarterly planning meeting to discuss Q4 goals and objectives',
    location: 'Conference Room A',
    agenda: [
      'Review Q3 achievements',
      'Set Q4 objectives',
      'Resource allocation',
      'Timeline planning'
    ]
  },
  {
    id: 2,
    name: 'Product Development Review',
    time: '2024-02-15T14:30:00Z',
    type: 'Review',
    joinedMembers: [2, 3, 4, 8], // User IDs
    duration: 45,
    status: 'In Progress',
    description: 'Weekly product development review and sprint planning',
    location: 'Virtual Meeting',
    agenda: [
      'Sprint review',
      'Demo new features',
      'Sprint planning',
      'Blockers discussion'
    ]
  },
  {
    id: 3,
    name: 'Team Standup',
    time: '2024-02-16T09:00:00Z',
    type: 'Daily',
    joinedMembers: [1, 2, 3, 4, 5, 6, 7, 8], // User IDs
    duration: 30,
    status: 'Scheduled',
    description: 'Daily team standup to sync on progress and blockers',
    location: 'Main Office',
    agenda: [
      'Yesterday\'s progress',
      'Today\'s goals',
      'Blockers and issues',
      'Team announcements'
    ]
  },
  {
    id: 4,
    name: 'Client Presentation',
    time: '2024-02-16T11:00:00Z',
    type: 'External',
    joinedMembers: [2, 4, 7], // User IDs
    duration: 60,
    status: 'Scheduled',
    description: 'Present project progress to key client stakeholders',
    location: 'Client Office',
    agenda: [
      'Project overview',
      'Progress update',
      'Timeline review',
      'Q&A session'
    ]
  },
  {
    id: 5,
    name: 'Sprint Retrospective',
    time: '2024-02-17T15:00:00Z',
    type: 'Sprint',
    joinedMembers: [1, 2, 3, 5, 6, 8], // User IDs
    duration: 60,
    status: 'Scheduled',
    description: 'Sprint retrospective to discuss what went well and improvements',
    location: 'Conference Room B',
    agenda: [
      'What went well',
      'What could be improved',
      'Action items',
      'Next sprint planning'
    ]
  },
  {
    id: 6,
    name: 'Architecture Review',
    time: '2024-02-18T10:30:00Z',
    type: 'Technical',
    joinedMembers: [1, 5, 6], // User IDs
    duration: 90,
    status: 'Scheduled',
    description: 'Technical architecture review for new system components',
    location: 'Virtual Meeting',
    agenda: [
      'System architecture overview',
      'Technical decisions review',
      'Performance considerations',
      'Security assessment'
    ]
  },
  {
    id: 7,
    name: 'Marketing Strategy Meeting',
    time: '2024-02-19T13:00:00Z',
    type: 'Strategy',
    joinedMembers: [2, 7], // User IDs
    duration: 45,
    status: 'Scheduled',
    description: 'Discuss marketing strategy for upcoming product launch',
    location: 'Marketing Office',
    agenda: [
      'Campaign planning',
      'Budget allocation',
      'Timeline coordination',
      'Success metrics'
    ]
  },
  {
    id: 8,
    name: 'Code Review Session',
    time: '2024-02-20T16:00:00Z',
    type: 'Technical',
    joinedMembers: [1, 3, 5], // User IDs
    duration: 60,
    status: 'Scheduled',
    description: 'Code review session for recent feature implementations',
    location: 'Virtual Meeting',
    agenda: [
      'Feature code review',
      'Best practices discussion',
      'Performance optimization',
      'Security considerations'
    ]
  }
];

// Helper functions to get related data
export const getUserById = (id) => users.find(user => user.id === id);
export const getProjectById = (id) => projects.find(project => project.id === id);
export const getTaskById = (id) => tasks.find(task => task.id === id);
export const getMeetingById = (id) => meetings.find(meeting => meeting.id === id);

export const getUsersByProject = (projectId) => {
  const project = getProjectById(projectId);
  return project ? project.members.map(userId => getUserById(userId)) : [];
};

export const getTasksByProject = (projectId) => {
  const project = getProjectById(projectId);
  return project ? project.tasks.map(taskId => getTaskById(taskId)) : [];
};

export const getTasksByUser = (userId) => {
  return tasks.filter(task => task.assignedTo === userId);
};

export const getMeetingsByUser = (userId) => {
  return meetings.filter(meeting => meeting.joinedMembers.includes(userId));
}; 