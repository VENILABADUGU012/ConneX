// Local Storage Service for managing application data
class LocalStorageService {
  constructor() {
    this.initializeData();
  }

  // Initialize default data if localStorage is empty
  initializeData() {
    if (!localStorage.getItem('tasks')) {
      this.setTasks(this.getDefaultTasks());
    }
    if (!localStorage.getItem('meetings')) {
      this.setMeetings(this.getDefaultMeetings());
    }
    if (!localStorage.getItem('projects')) {
      this.setProjects(this.getDefaultProjects());
    }
    if (!localStorage.getItem('members')) {
      this.setMembers(this.getDefaultMembers());
    }
    if (!localStorage.getItem('actions')) {
      this.setActions(this.getDefaultActions());
    }
    if (!localStorage.getItem('timeline')) {
      this.setTimeline(this.getDefaultTimeline());
    }
  }

  // Tasks Management
  getTasks() {
    const tasks = localStorage.getItem('tasks');
    return tasks ? JSON.parse(tasks) : [];
  }

  setTasks(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  addTask(task) {
    const tasks = this.getTasks();
    const newTask = {
      ...task,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    this.setTasks(tasks);
    return newTask;
  }

  updateTask(taskId, updates) {
    const tasks = this.getTasks();
    const index = tasks.findIndex(task => task.id === taskId);
    if (index !== -1) {
      tasks[index] = { ...tasks[index], ...updates };
      this.setTasks(tasks);
      return tasks[index];
    }
    return null;
  }

  deleteTask(taskId) {
    const tasks = this.getTasks();
    const filteredTasks = tasks.filter(task => task.id !== taskId);
    this.setTasks(filteredTasks);
  }

  completeTask(taskId) {
    return this.updateTask(taskId, {
      status: 'Completed',
      completedAt: new Date().toISOString()
    });
  }

  // Meetings Management
  getMeetings() {
    const meetings = localStorage.getItem('meetings');
    return meetings ? JSON.parse(meetings) : { ongoing: [], upcoming: [], history: [] };
  }

  setMeetings(meetings) {
    localStorage.setItem('meetings', JSON.stringify(meetings));
  }

  addMeeting(meeting, type = 'upcoming') {
    const meetings = this.getMeetings();
    const newMeeting = {
      ...meeting,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    meetings[type].push(newMeeting);
    this.setMeetings(meetings);
    return newMeeting;
  }

  updateMeeting(meetingId, updates, type = 'upcoming') {
    const meetings = this.getMeetings();
    const index = meetings[type].findIndex(meeting => meeting.id === meetingId);
    if (index !== -1) {
      meetings[type][index] = { ...meetings[type][index], ...updates };
      this.setMeetings(meetings);
      return meetings[type][index];
    }
    return null;
  }

  deleteMeeting(meetingId, type = 'upcoming') {
    const meetings = this.getMeetings();
    meetings[type] = meetings[type].filter(meeting => meeting.id !== meetingId);
    this.setMeetings(meetings);
  }

  startMeeting(meetingId) {
    const meetings = this.getMeetings();
    const meetingIndex = meetings.upcoming.findIndex(m => m.id === meetingId);
    if (meetingIndex !== -1) {
      const meeting = meetings.upcoming[meetingIndex];
      meeting.status = 'In Progress';
      meeting.startTime = new Date().toLocaleTimeString();
      meetings.ongoing.push(meeting);
      meetings.upcoming.splice(meetingIndex, 1);
      this.setMeetings(meetings);
      return meeting;
    }
    return null;
  }

  endMeeting(meetingId) {
    const meetings = this.getMeetings();
    const meetingIndex = meetings.ongoing.findIndex(m => m.id === meetingId);
    if (meetingIndex !== -1) {
      const meeting = meetings.ongoing[meetingIndex];
      meeting.status = 'Completed';
      meeting.endTime = new Date().toLocaleTimeString();
      meeting.completedAt = new Date().toISOString();
      meetings.history.push(meeting);
      meetings.ongoing.splice(meetingIndex, 1);
      this.setMeetings(meetings);
      return meeting;
    }
    return null;
  }

  // Projects Management
  getProjects() {
    const projects = localStorage.getItem('projects');
    return projects ? JSON.parse(projects) : [];
  }

  setProjects(projects) {
    localStorage.setItem('projects', JSON.stringify(projects));
  }

  addProject(project) {
    const projects = this.getProjects();
    const newProject = {
      ...project,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      progress: 0
    };
    projects.push(newProject);
    this.setProjects(projects);
    return newProject;
  }

  updateProject(projectId, updates) {
    const projects = this.getProjects();
    const index = projects.findIndex(project => project.id === projectId);
    if (index !== -1) {
      projects[index] = { ...projects[index], ...updates };
      this.setProjects(projects);
      return projects[index];
    }
    return null;
  }

  deleteProject(projectId) {
    const projects = this.getProjects();
    const filteredProjects = projects.filter(project => project.id !== projectId);
    this.setProjects(filteredProjects);
  }

  // Members Management
  getMembers() {
    const members = localStorage.getItem('members');
    return members ? JSON.parse(members) : [];
  }

  setMembers(members) {
    localStorage.setItem('members', JSON.stringify(members));
  }

  addMember(member) {
    const members = this.getMembers();
    const newMember = {
      ...member,
      id: Date.now(),
      joinDate: new Date().toISOString(),
      tasksCompleted: 0,
      currentTasks: 0
    };
    members.push(newMember);
    this.setMembers(members);
    return newMember;
  }

  updateMember(memberId, updates) {
    const members = this.getMembers();
    const index = members.findIndex(member => member.id === memberId);
    if (index !== -1) {
      members[index] = { ...members[index], ...updates };
      this.setMembers(members);
      return members[index];
    }
    return null;
  }

  // Actions Management
  getActions() {
    const actions = localStorage.getItem('actions');
    return actions ? JSON.parse(actions) : [];
  }

  setActions(actions) {
    localStorage.setItem('actions', JSON.stringify(actions));
  }

  addAction(action) {
    const actions = this.getActions();
    const newAction = {
      ...action,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    actions.push(newAction);
    this.setActions(actions);
    return newAction;
  }

  updateAction(actionId, updates) {
    const actions = this.getActions();
    const index = actions.findIndex(action => action.id === actionId);
    if (index !== -1) {
      actions[index] = { ...actions[index], ...updates };
      this.setActions(actions);
      return actions[index];
    }
    return null;
  }

  deleteAction(actionId) {
    const actions = this.getActions();
    const filteredActions = actions.filter(action => action.id !== actionId);
    this.setActions(filteredActions);
  }

  completeAction(actionId) {
    return this.updateAction(actionId, {
      status: 'Completed',
      completedAt: new Date().toISOString()
    });
  }

  // Timeline Management
  getTimeline() {
    const timeline = localStorage.getItem('timeline');
    return timeline ? JSON.parse(timeline) : [];
  }

  setTimeline(timeline) {
    localStorage.setItem('timeline', JSON.stringify(timeline));
  }

  addTimelineItem(item) {
    const timeline = this.getTimeline();
    const newItem = {
      ...item,
      id: Date.now(),
      time: new Date().toISOString(),
      date: new Date().toISOString().split('T')[0]
    };
    timeline.unshift(newItem);
    this.setTimeline(timeline);
    return newItem;
  }

  // Default Data
  getDefaultTasks() {
    return [
      {
        id: 1,
        title: 'Design user authentication system',
        deadline: '2024-02-20',
        status: 'In Progress',
        priority: 'High',
        assignee: 'John Doe',
        projectId: 1
      },
      {
        id: 2,
        title: 'Implement payment gateway integration',
        deadline: '2024-02-25',
        status: 'Pending',
        priority: 'High',
        assignee: 'Sarah Smith',
        projectId: 1
      },
      {
        id: 3,
        title: 'Create product catalog API',
        deadline: '2024-02-28',
        status: 'In Progress',
        priority: 'Medium',
        assignee: 'Mike Johnson',
        projectId: 1
      }
    ];
  }

  getDefaultMeetings() {
    return {
      ongoing: [
        {
          id: 1,
          name: 'Q4 Planning Session',
          host: 'Sarah Smith',
          participants: 8,
          startTime: '10:00 AM',
          duration: '1 hour',
          status: 'In Progress'
        }
      ],
      upcoming: [
        {
          id: 3,
          name: 'Team Standup',
          host: 'Mike Johnson',
          participants: 12,
          date: '2024-02-15',
          time: '9:00 AM',
          duration: '30 minutes',
          type: 'Daily'
        },
        {
          id: 4,
          name: 'Client Presentation',
          host: 'Emma Wilson',
          participants: 6,
          date: '2024-02-16',
          time: '11:00 AM',
          duration: '1 hour',
          type: 'External'
        }
      ],
      history: [
        {
          id: 7,
          name: 'Q3 Planning Session',
          date: '2024-01-30',
          host: 'Sarah Smith',
          members: ['John Doe', 'Mike Johnson', 'Emma Wilson', 'Alex Brown'],
          hasDocument: true,
          hasRecording: true,
          duration: '1.5 hours',
          status: 'Completed'
        }
      ]
    };
  }

  getDefaultProjects() {
    return [
      {
        id: 1,
        name: 'E-commerce Platform',
        status: 'In Progress',
        progress: 75,
        team: ['John', 'Sarah', 'Mike'],
        dueDate: '2024-02-15',
        priority: 'High',
        description: 'Building a modern e-commerce platform with React and Node.js',
        githubUrl: 'https://github.com/company/ecommerce-platform',
        documentation: 'https://docs.company.com/ecommerce',
        createdAt: '2024-01-15T10:00:00.000Z'
      },
      {
        id: 2,
        name: 'Mobile App Development',
        status: 'Planning',
        progress: 25,
        team: ['Alex', 'Emma'],
        dueDate: '2024-03-01',
        priority: 'Medium',
        description: 'Cross-platform mobile app for iOS and Android',
        githubUrl: 'https://github.com/company/mobile-app',
        documentation: 'https://docs.company.com/mobile-app',
        createdAt: '2024-01-20T14:30:00.000Z'
      },
      {
        id: 3,
        name: 'Website Redesign',
        status: 'Completed',
        progress: 100,
        team: ['David', 'Lisa'],
        dueDate: '2024-01-30',
        priority: 'Low',
        description: 'Complete redesign of company website with modern UI/UX',
        githubUrl: 'https://github.com/company/website-redesign',
        documentation: 'https://docs.company.com/website',
        createdAt: '2024-01-01T09:00:00.000Z'
      }
    ];
  }

  getDefaultMembers() {
    return [
      {
        id: 1,
        name: 'John Doe',
        role: 'Senior Software Engineer',
        department: 'Engineering',
        email: 'john.doe@company.com',
        discord: 'john_doe#1234',
        linkedin: 'linkedin.com/in/johndoe',
        avatar: 'JD',
        projects: ['ecommerce', 'api'],
        tasksCompleted: 45,
        currentTasks: 3,
        skills: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
        bio: 'Full-stack developer with 5+ years of experience in web development. Passionate about clean code and user experience.',
        joinDate: '2022-03-15'
      },
      {
        id: 2,
        name: 'Sarah Smith',
        role: 'Product Manager',
        department: 'Product',
        email: 'sarah.smith@company.com',
        discord: 'sarah_smith#5678',
        linkedin: 'linkedin.com/in/sarahsmith',
        avatar: 'SS',
        projects: ['ecommerce', 'mobile', 'website'],
        tasksCompleted: 32,
        currentTasks: 5,
        skills: ['Product Strategy', 'Agile', 'User Research', 'Analytics'],
        bio: 'Product manager with expertise in user-centered design and data-driven decision making. Led successful product launches.',
        joinDate: '2021-08-20'
      }
    ];
  }

  getDefaultActions() {
    return [
      {
        id: 1,
        title: 'Update project documentation',
        description: 'Review and update the API documentation for the new features',
        assignee: 'Sarah Smith',
        dueDate: '2024-02-20',
        priority: 'High',
        status: 'In Progress',
        category: 'Documentation'
      },
      {
        id: 2,
        title: 'Review pull request #123',
        description: 'Code review for the new authentication feature',
        assignee: 'Mike Johnson',
        dueDate: '2024-02-18',
        priority: 'Medium',
        status: 'Pending',
        category: 'Code Review'
      }
    ];
  }

  getDefaultTimeline() {
    return [
      {
        id: 1,
        type: 'task_completed',
        title: 'User Authentication System Design',
        description: 'Completed the design and implementation of user authentication system with OAuth integration',
        project: 'ecommerce',
        department: 'engineering',
        user: 'John Doe',
        time: '2024-02-15 14:30',
        date: '2024-02-15',
        priority: 'High',
        hasDocument: true,
        hasMeeting: true,
        hasGitHub: true,
        members: ['Sarah Smith', 'Mike Johnson']
      }
    ];
  }

  // Utility methods
  clearAllData() {
    localStorage.clear();
    this.initializeData();
  }

  exportData() {
    return {
      tasks: this.getTasks(),
      meetings: this.getMeetings(),
      projects: this.getProjects(),
      members: this.getMembers(),
      actions: this.getActions(),
      timeline: this.getTimeline()
    };
  }

  importData(data) {
    if (data.tasks) this.setTasks(data.tasks);
    if (data.meetings) this.setMeetings(data.meetings);
    if (data.projects) this.setProjects(data.projects);
    if (data.members) this.setMembers(data.members);
    if (data.actions) this.setActions(data.actions);
    if (data.timeline) this.setTimeline(data.timeline);
  }
}

export const localStorageService = new LocalStorageService(); 