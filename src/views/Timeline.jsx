import React, { useState, useEffect } from 'react';
import { localStorageService } from '../services/localStorageService';

const Timeline = () => {
  const [selectedProject, setSelectedProject] = useState('all');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [timelineData, setTimelineData] = useState([]);

  // Load timeline from localStorage
  useEffect(() => {
    loadTimeline();
    // Add example activities for each filter option
    addExampleActivities();
    
    // Refresh timeline data every 30 seconds to ensure dynamic state syncing
    const interval = setInterval(() => {
      loadTimeline();
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const loadTimeline = () => {
    const timeline = localStorageService.getTimeline();
    // Show up to 10 latest changes
    const sortedTimeline = timeline.sort((a, b) => new Date(b.date + ' ' + b.time) - new Date(a.date + ' ' + a.time));
    setTimelineData(sortedTimeline.slice(0, 10));
  };

  const addExampleActivities = () => {
    const existingTimeline = localStorageService.getTimeline();
    const exampleActivities = [
      // E-commerce Platform activities
      {
        id: Date.now() + 1,
        type: 'task_completed',
        title: 'Payment gateway integration completed',
        description: 'Successfully integrated Stripe payment processing with webhook handling',
        project: 'ecommerce',
        department: 'engineering',
        user: 'John Doe',
        priority: 'High',
        hasDocument: true,
        hasMeeting: false,
        hasGitHub: true,
        members: ['John Doe', 'Sarah Smith'],
        date: '2024-02-15',
        time: '14:30:00'
      },
      {
        id: Date.now() + 2,
        type: 'meeting_completed',
        title: 'E-commerce platform architecture review',
        description: 'Technical review meeting for system architecture and database design',
        project: 'ecommerce',
        department: 'engineering',
        user: 'Mike Johnson',
        priority: 'Medium',
        hasDocument: true,
        hasMeeting: true,
        hasGitHub: false,
        members: ['Mike Johnson', 'Alex Brown', 'David Lee'],
        date: '2024-02-14',
        time: '10:00:00'
      },
      {
        id: Date.now() + 3,
        type: 'milestone_reached',
        title: 'E-commerce MVP launched',
        description: 'Minimum viable product successfully deployed to production',
        project: 'ecommerce',
        department: 'product',
        user: 'Sarah Smith',
        priority: 'High',
        hasDocument: true,
        hasMeeting: true,
        hasGitHub: true,
        members: ['Sarah Smith', 'John Doe', 'Emma Wilson'],
        date: '2024-02-13',
        time: '16:00:00'
      },
      
      // Mobile App Development activities
      {
        id: Date.now() + 4,
        type: 'design_completed',
        title: 'Mobile app UI design finalized',
        description: 'Complete UI/UX design for cross-platform mobile application',
        project: 'mobile',
        department: 'design',
        user: 'Emma Wilson',
        priority: 'Medium',
        hasDocument: true,
        hasMeeting: false,
        hasGitHub: false,
        members: ['Emma Wilson', 'Alex Brown'],
        date: '2024-02-12',
        time: '15:30:00'
      },
      {
        id: Date.now() + 5,
        type: 'code_review',
        title: 'React Native setup code review',
        description: 'Code review for development environment configuration',
        project: 'mobile',
        department: 'engineering',
        user: 'Alex Brown',
        priority: 'Low',
        hasDocument: false,
        hasMeeting: false,
        hasGitHub: true,
        members: ['Alex Brown', 'Mike Johnson'],
        date: '2024-02-11',
        time: '11:00:00'
      },
      
      // Website Redesign activities
      {
        id: Date.now() + 6,
        type: 'task_completed',
        title: 'Responsive design implementation',
        description: 'Completed responsive design implementation for all device sizes',
        project: 'website',
        department: 'engineering',
        user: 'Mike Johnson',
        priority: 'Medium',
        hasDocument: true,
        hasMeeting: false,
        hasGitHub: true,
        members: ['Mike Johnson', 'Emma Wilson'],
        date: '2024-02-10',
        time: '13:45:00'
      },
      {
        id: Date.now() + 7,
        type: 'meeting_completed',
        title: 'Website redesign client presentation',
        description: 'Presented final design to client stakeholders',
        project: 'website',
        department: 'marketing',
        user: 'Lisa Chen',
        priority: 'High',
        hasDocument: true,
        hasMeeting: true,
        hasGitHub: false,
        members: ['Lisa Chen', 'Emma Wilson', 'Sarah Smith'],
        date: '2024-02-09',
        time: '14:00:00'
      },
      
      // API Integration activities
      {
        id: Date.now() + 8,
        type: 'bug_fixed',
        title: 'API authentication bug resolved',
        description: 'Fixed OAuth 2.0 authentication issue in payment API',
        project: 'api',
        department: 'engineering',
        user: 'David Lee',
        priority: 'High',
        hasDocument: false,
        hasMeeting: false,
        hasGitHub: true,
        members: ['David Lee', 'John Doe'],
        date: '2024-02-08',
        time: '09:15:00'
      },
      {
        id: Date.now() + 9,
        type: 'milestone_reached',
        title: 'Third-party API integration completed',
        description: 'Successfully integrated all required third-party APIs',
        project: 'api',
        department: 'engineering',
        user: 'John Doe',
        priority: 'High',
        hasDocument: true,
        hasMeeting: true,
        hasGitHub: true,
        members: ['John Doe', 'David Lee', 'Alex Brown'],
        date: '2024-02-07',
        time: '17:30:00'
      },
      
      // Engineering department activities
      {
        id: Date.now() + 10,
        type: 'code_review',
        title: 'Database optimization review',
        description: 'Code review for database query optimization improvements',
        project: 'all',
        department: 'engineering',
        user: 'David Lee',
        priority: 'Medium',
        hasDocument: false,
        hasMeeting: false,
        hasGitHub: true,
        members: ['David Lee', 'John Doe', 'Alex Brown'],
        date: '2024-02-06',
        time: '10:30:00'
      },
      
      // Design department activities
      {
        id: Date.now() + 11,
        type: 'design_completed',
        title: 'Design system documentation updated',
        description: 'Updated comprehensive design system documentation',
        project: 'all',
        department: 'design',
        user: 'Emma Wilson',
        priority: 'Low',
        hasDocument: true,
        hasMeeting: false,
        hasGitHub: false,
        members: ['Emma Wilson'],
        date: '2024-02-05',
        time: '16:00:00'
      },
      
      // Product department activities
      {
        id: Date.now() + 12,
        type: 'meeting_completed',
        title: 'Q1 product roadmap planning',
        description: 'Quarterly product roadmap planning session',
        project: 'all',
        department: 'product',
        user: 'Sarah Smith',
        priority: 'High',
        hasDocument: true,
        hasMeeting: true,
        hasGitHub: false,
        members: ['Sarah Smith', 'Emma Wilson', 'Lisa Chen'],
        date: '2024-02-04',
        time: '13:00:00'
      },
      
      // Marketing department activities
      {
        id: Date.now() + 13,
        type: 'task_completed',
        title: 'Marketing campaign analytics setup',
        description: 'Configured analytics tracking for new marketing campaigns',
        project: 'all',
        department: 'marketing',
        user: 'Lisa Chen',
        priority: 'Medium',
        hasDocument: true,
        hasMeeting: false,
        hasGitHub: false,
        members: ['Lisa Chen', 'Sarah Smith'],
        date: '2024-02-03',
        time: '11:45:00'
      }
    ];

    // Only add activities that don't already exist (check by title and type)
    const existingActivities = existingTimeline.map(item => `${item.title}-${item.type}`);
    const activitiesToAdd = exampleActivities.filter(activity => 
      !existingActivities.includes(`${activity.title}-${activity.type}`)
    );
    
    activitiesToAdd.forEach(activity => {
      localStorageService.addTimelineItem(activity);
    });
  };

  // Dummy data for projects
  const projects = [
    { id: 'all', name: 'All Projects' },
    { id: 'ecommerce', name: 'E-commerce Platform' },
    { id: 'mobile', name: 'Mobile App Development' },
    { id: 'website', name: 'Website Redesign' },
    { id: 'api', name: 'API Integration' }
  ];

  // Dummy data for departments
  const departments = [
    { id: 'all', name: 'All Departments' },
    { id: 'engineering', name: 'Engineering' },
    { id: 'design', name: 'Design' },
    { id: 'product', name: 'Product' },
    { id: 'marketing', name: 'Marketing' }
  ];

  const handleViewDocument = (item) => {
    // Open mock document link in new tab
    window.open('https://example.com/mock-doc', '_blank');
  };

  const handleViewMeeting = (item) => {
    // Show meeting details in a modal or alert
    alert(`Meeting Details for: ${item.title}\n\nDate: ${item.date}\nTime: ${item.time}\nUser: ${item.user}\nDescription: ${item.description}`);
  };

  const handleViewGitHub = (item) => {
    // Open mock GitHub repo in new tab
    window.open('https://github.com/mockuser/mockrepo', '_blank');
  };

  const handleViewMembers = (item) => {
    // Show members in a modal or alert
    alert(`Team Members for: ${item.title}\n\nMembers: ${item.members.join(', ')}\n\nProject: ${item.project}\nDepartment: ${item.department}`);
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'task_completed':
        return (
          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'meeting_completed':
        return (
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        );
      case 'milestone_reached':
        return (
          <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        );
      case 'code_review':
        return (
          <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        );
      case 'bug_fixed':
        return (
          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        );
      case 'design_completed':
        return (
          <svg className="w-5 h-5 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTime = (timeString) => {
    if (!timeString) return '';
    const date = new Date(timeString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  // Filter timeline data based on selected project and department
  const filteredTimeline = timelineData.filter(item => {
    const projectMatch = selectedProject === 'all' || item.project === selectedProject;
    const departmentMatch = selectedDepartment === 'all' || item.department === selectedDepartment;
    return projectMatch && departmentMatch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Timeline</h1>
        <p className="text-gray-600 mt-2">Track project activities and milestones</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Project</label>
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Department</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {departments.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Activity Timeline</h2>
        </div>
        
        <div className="p-6">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>
            
            <div className="space-y-8">
              {filteredTimeline.length === 0 ? (
                <div className="text-center py-12">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No timeline items</h3>
                  <p className="mt-1 text-sm text-gray-500">No activities found for the selected filters.</p>
                </div>
              ) : (
                filteredTimeline.map((item, index) => (
                  <div key={item.id} className="relative group">
                    {/* Timeline dot */}
                    <div className="absolute left-6 transform -translate-x-1/2 w-3 h-3 bg-white border-2 border-blue-500 rounded-full z-10"></div>
                    
                    {/* Content */}
                    <div className="ml-12 relative">
                      <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors duration-200">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <div className="flex items-center space-x-2">
                                {getTypeIcon(item.type)}
                                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                              </div>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(item.priority)}`}>
                                {item.priority}
                              </span>
                            </div>
                            
                            <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                            
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>by {item.user}</span>
                              <span>{formatDate(item.date)}</span>
                              <span>{formatTime(item.time)}</span>
                            </div>
                          </div>

                          {/* Action Icons */}
                          <div className="flex items-center space-x-2">
                            {/* Documents Icon */}
                            <a 
                              href={`https://example.com/timeline/docs/${item.id}`}
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg transition-colors duration-200 text-blue-500 hover:text-blue-600 hover:bg-blue-50"
                              title="View Documents"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                                <polyline points="14,2 14,8 20,8" />
                                <line x1="16" y1="13" x2="8" y2="13" />
                                <line x1="16" y1="17" x2="8" y2="17" />
                                <polyline points="10,9 9,9 8,9" />
                              </svg>
                            </a>
                            
                            {/* Recording Icon */}
                            <a 
                              href={`https://example.com/timeline/recording/${item.id}`}
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg transition-colors duration-200 text-blue-500 hover:text-blue-600 hover:bg-blue-50"
                              title="View Recording"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m22 8-6 4 6 4V8Z" />
                                <rect width="14" height="12" x="2" y="6" rx="2" ry="2" />
                              </svg>
                            </a>
                            
                            {/* GitHub Icon */}
                            <a 
                              href={`https://github.com/example/repo/${item.id}`}
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg transition-colors duration-200 text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                              title="View on GitHub"
                            >
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                              </svg>
                            </a>
                          </div>
                        </div>


                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline; 