import React, { useState, useEffect } from 'react';
import { localStorageService } from '../services/localStorageService';

const Home = () => {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [meetings, setMeetings] = useState({});
  const [members, setMembers] = useState([]);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState('Engineering');

  // Load data from localStorage
  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    const projectsData = localStorageService.getProjects();
    const tasksData = localStorageService.getTasks();
    const meetingsData = localStorageService.getMeetings();
    const membersData = localStorageService.getMembers();

    setProjects(projectsData);
    setTasks(tasksData);
    setMeetings(meetingsData);
    setMembers(membersData);
  };

  // Get today's meetings count
  const getTodayMeetingsCount = () => {
    const today = new Date().toISOString().split('T')[0];
    return meetings.upcoming ? meetings.upcoming.filter(meeting => meeting.date === today).length : 0;
  };

  // Get pending tasks count
  const getPendingTasksCount = () => {
    return tasks.filter(task => task.status !== 'Completed').length;
  };

  // Get active projects count
  const getActiveProjectsCount = () => {
    return projects.filter(project => project.status === 'In Progress').length;
  };

  // Handle project click
  const handleProjectClick = (projectId) => {
    // Navigate to project details page
    window.location.href = `/project/${projectId}`;
  };

  // Handle profile dropdown
  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  // Handle dropdown item click
  const handleDropdownItemClick = (action) => {
    setIsProfileDropdownOpen(false);
    switch (action) {
      case 'personal-info':
        alert('Navigate to Personal Info page');
        break;
      case 'teams':
        alert('Show teams list');
        break;
      case 'settings':
        alert('Navigate to Settings page');
        break;
      case 'logout':
        // This will be handled by the TopBar component
        break;
      default:
        break;
    }
  };

  // Enhanced task progress calculations with accurate data
  const taskProgress = {
    completed: tasks.filter(t => t.status === 'Completed').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    pending: tasks.filter(t => t.status === 'Pending').length,
    blocked: tasks.filter(t => t.status === 'Blocked').length,
    overdue: tasks.filter(t => {
      if (t.status === 'Completed') return false;
      if (!t.dueDate) return false;
      return new Date(t.dueDate) < new Date();
    }).length
  };

  const totalTasks = taskProgress.completed + taskProgress.inProgress + taskProgress.pending + taskProgress.blocked;
  
  // Calculate accurate percentages with proper rounding
  const calculatePercentage = (count) => {
    if (totalTasks === 0) return 0;
    return Math.round((count / totalTasks) * 100);
  };
  
  const taskProgressPercentages = {
    completed: calculatePercentage(taskProgress.completed),
    inProgress: calculatePercentage(taskProgress.inProgress),
    pending: calculatePercentage(taskProgress.pending),
    blocked: calculatePercentage(taskProgress.blocked)
  };

  // Calculate completion rate
  const completionRate = totalTasks > 0 ? Math.round((taskProgress.completed / totalTasks) * 100) : 0;
  
  // Calculate average task completion time (if available)
  const completedTasks = tasks.filter(t => t.status === 'Completed' && t.completedAt);
  const avgCompletionTime = completedTasks.length > 0 
    ? Math.round(completedTasks.reduce((acc, task) => {
        const created = new Date(task.createdAt || task.created);
        const completed = new Date(task.completedAt);
        return acc + (completed - created);
      }, 0) / completedTasks.length / (1000 * 60 * 60 * 24)) // Convert to days
    : 0;

  // Dummy data for recent actions
  const recentActions = [
    {
      id: 1,
      type: 'project_created',
      title: 'New project "E-commerce Platform" was created',
      user: 'John Doe',
      time: '2 hours ago',
      color: 'blue'
    },
    {
      id: 2,
      type: 'meeting_completed',
      title: 'Meeting "Q4 Planning" completed',
      user: 'Sarah Smith',
      time: '4 hours ago',
      color: 'green'
    },
    {
      id: 3,
      type: 'task_assigned',
      title: 'Task "Update documentation" assigned to Sarah',
      user: 'Mike Johnson',
      time: '6 hours ago',
      color: 'yellow'
    },
    {
      id: 4,
      type: 'milestone_reached',
      title: 'Milestone "Phase 1 Complete" reached',
      user: 'Alex Brown',
      time: '1 day ago',
      color: 'purple'
    },
    {
      id: 5,
      type: 'comment_added',
      title: 'Comment added to "Mobile App Development"',
      user: 'Emma Wilson',
      time: '1 day ago',
      color: 'gray'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Planning':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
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

  const getActionColor = (color) => {
    switch (color) {
      case 'blue':
        return 'bg-blue-500';
      case 'green':
        return 'bg-green-500';
      case 'yellow':
        return 'bg-yellow-500';
      case 'purple':
        return 'bg-purple-500';
      case 'gray':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Dashboard Title */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Enhanced Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Projects</p>
              <p className="text-2xl font-semibold text-gray-900">{getActiveProjectsCount()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Today's Meetings</p>
              <p className="text-2xl font-semibold text-gray-900">{getTodayMeetingsCount()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Tasks</p>
              <p className="text-2xl font-semibold text-gray-900">{totalTasks}</p>
              <p className="text-xs text-gray-500">{completionRate}% completed</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Team Members</p>
              <p className="text-2xl font-semibold text-gray-900">{members.length}</p>
            </div>
          </div>
        </div>
      </div>



      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Project Cards */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">My Projects</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((project) => (
                  <div 
                    key={project.id} 
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200 cursor-pointer"
                    onClick={() => handleProjectClick(project.id)}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-semibold text-gray-900 text-sm">{project.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                        {project.status}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 text-xs mb-3 line-clamp-2">{project.description}</p>
                    
                    {/* Progress Bar */}
                    <div className="mb-3">
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex -space-x-2">
                        {project.team && project.team.slice(0, 3).map((member, index) => (
                          <div key={index} className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center border-2 border-white">
                            <span className="text-xs font-medium text-gray-600">{member.charAt(0)}</span>
                          </div>
                        ))}
                        {project.team && project.team.length > 3 && (
                          <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center border-2 border-white">
                            <span className="text-xs font-medium text-gray-500">+{project.team.length - 3}</span>
                          </div>
                        )}
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(project.priority)}`}>
                        {project.priority}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Task Progress Widget */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Task Progress</h2>
            </div>
            <div className="p-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{completionRate}%</div>
                  <div className="text-xs text-green-700">Completion Rate</div>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{totalTasks}</div>
                  <div className="text-xs text-blue-700">Total Tasks</div>
                </div>
              </div>

              {/* Enhanced Pie Chart */}
              <div className="relative w-32 h-32 mx-auto mb-6">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 32 32">
                  {/* Background circle */}
                  <circle
                    cx="16"
                    cy="16"
                    r="14"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="4"
                  />
                  
                  {/* Completed tasks */}
                  {taskProgressPercentages.completed > 0 && (
                    <circle
                      cx="16"
                      cy="16"
                      r="14"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="4"
                      strokeDasharray={`${(taskProgressPercentages.completed / 100) * 88} 88`}
                      strokeLinecap="round"
                    />
                  )}
                  
                  {/* In Progress tasks */}
                  {taskProgressPercentages.inProgress > 0 && (
                    <circle
                      cx="16"
                      cy="16"
                      r="14"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="4"
                      strokeDasharray={`${(taskProgressPercentages.inProgress / 100) * 88} 88`}
                      strokeDashoffset={`-${(taskProgressPercentages.completed / 100) * 88}`}
                      strokeLinecap="round"
                    />
                  )}
                  
                  {/* Pending tasks */}
                  {taskProgressPercentages.pending > 0 && (
                    <circle
                      cx="16"
                      cy="16"
                      r="14"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="4"
                      strokeDasharray={`${(taskProgressPercentages.pending / 100) * 88} 88`}
                      strokeDashoffset={`-${((taskProgressPercentages.completed + taskProgressPercentages.inProgress) / 100) * 88}`}
                      strokeLinecap="round"
                    />
                  )}
                  
                  {/* Blocked tasks */}
                  {taskProgressPercentages.blocked > 0 && (
                    <circle
                      cx="16"
                      cy="16"
                      r="14"
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="4"
                      strokeDasharray={`${(taskProgressPercentages.blocked / 100) * 88} 88`}
                      strokeDashoffset={`-${((taskProgressPercentages.completed + taskProgressPercentages.inProgress + taskProgressPercentages.pending) / 100) * 88}`}
                      strokeLinecap="round"
                    />
                  )}
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-900">{totalTasks}</div>
                    <div className="text-xs text-gray-500">Total</div>
                  </div>
                </div>
              </div>

              {/* Enhanced Legend with Counts */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">Completed</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-gray-900">{taskProgress.completed}</div>
                    <div className="text-xs text-gray-500">{taskProgressPercentages.completed}%</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-2 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">In Progress</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-gray-900">{taskProgress.inProgress}</div>
                    <div className="text-xs text-gray-500">{taskProgressPercentages.inProgress}%</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-2 bg-yellow-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">Pending</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-gray-900">{taskProgress.pending}</div>
                    <div className="text-xs text-gray-500">{taskProgressPercentages.pending}%</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-2 bg-red-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">Blocked</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-gray-900">{taskProgress.blocked}</div>
                    <div className="text-xs text-gray-500">{taskProgressPercentages.blocked}%</div>
                  </div>
                </div>

                {/* Overdue tasks indicator */}
                {taskProgress.overdue > 0 && (
                  <div className="flex items-center justify-between p-2 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-700">Overdue</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-orange-600">{taskProgress.overdue}</div>
                      <div className="text-xs text-orange-500">Tasks</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Additional Metrics */}
              {avgCompletionTime > 0 && (
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-sm font-medium text-gray-700">Avg. Completion Time</div>
                    <div className="text-lg font-bold text-gray-900">{avgCompletionTime} days</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Actions</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {recentActions.map((action) => (
              <div key={action.id} className="flex items-center space-x-4">
                <div className={`w-2 h-2 ${getActionColor(action.color)} rounded-full`}></div>
                <div className="flex-1">
                  <p className="text-gray-700">{action.title}</p>
                  <p className="text-sm text-gray-500">by {action.user}</p>
                </div>
                <span className="text-sm text-gray-500">{action.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home; 