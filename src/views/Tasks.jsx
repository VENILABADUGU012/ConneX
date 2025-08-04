import React, { useState, useEffect } from 'react';
import { localStorageService } from '../services/localStorageService';

const Tasks = () => {
  const [activeTab, setActiveTab] = useState('assigned');
  const [tasks, setTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Load tasks from localStorage
  useEffect(() => {
    loadTasks();
    // Add the five additional example tasks if they don't exist
    addExampleTasks();
  }, []);

  const loadTasks = () => {
    const allTasks = localStorageService.getTasks();
    const assigned = allTasks.filter(task => task.status !== 'Completed');
    const completed = allTasks.filter(task => task.status === 'Completed');
    setTasks(assigned);
    setCompletedTasks(completed);
  };

  const addExampleTasks = () => {
    const existingTasks = localStorageService.getTasks();
    const newTasks = [
      {
        id: Date.now() + 1,
        title: "Integrate user authentication",
        deadline: "2024-03-10",
        status: "In Progress",
        assignee: "Sarah Lee",
        priority: "High",
        description: "Implement OAuth 2.0 authentication with JWT tokens for secure user login",
        projectId: 1,
        notes: []
      },
      {
        id: Date.now() + 2,
        title: "Design landing page UI",
        deadline: "2024-03-15",
        status: "Pending",
        assignee: "Alex Brown",
        priority: "Low",
        description: "Create modern and responsive landing page design with user-friendly interface",
        projectId: 2,
        notes: []
      },
      {
        id: Date.now() + 3,
        title: "Optimize database queries",
        deadline: "2024-03-12",
        status: "In Progress",
        assignee: "Michael Scott",
        priority: "Medium",
        description: "Improve database performance by optimizing slow queries and adding proper indexing",
        projectId: 1,
        notes: []
      },
      {
        id: Date.now() + 4,
        title: "Write unit tests for API",
        deadline: "2024-03-18",
        status: "Pending",
        assignee: "Rachel Green",
        priority: "High",
        description: "Create comprehensive unit tests for all API endpoints to ensure code quality",
        projectId: 3,
        notes: []
      },
      {
        id: Date.now() + 5,
        title: "Prepare project documentation",
        deadline: "2024-03-20",
        status: "Pending",
        assignee: "John Doe",
        priority: "Low",
        description: "Create detailed project documentation including setup guides and API references",
        projectId: 2,
        notes: []
      }
    ];

    // Only add tasks that don't already exist (check by title)
    const existingTitles = existingTasks.map(task => task.title);
    const tasksToAdd = newTasks.filter(task => !existingTitles.includes(task.title));
    
    tasksToAdd.forEach(task => {
      localStorageService.addTask(task);
    });
  };

  const handleCompleteTask = (taskId) => {
    const updatedTask = localStorageService.completeTask(taskId);
    if (updatedTask) {
      // Add to timeline
      localStorageService.addTimelineItem({
        type: 'task_completed',
        title: updatedTask.title,
        description: `Task "${updatedTask.title}" was completed`,
        project: 'all',
        department: 'engineering',
        user: updatedTask.assignee,
        priority: updatedTask.priority,
        hasDocument: false,
        hasMeeting: false,
        hasGitHub: false,
        members: [updatedTask.assignee]
      });
      loadTasks();
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowEditModal(true);
  };

  const handleSaveTask = (updatedTask) => {
    localStorageService.updateTask(updatedTask.id, updatedTask);
    setShowEditModal(false);
    setEditingTask(null);
    loadTasks();
  };

  const handleDeleteTask = (task) => {
    setTaskToDelete(task);
    setShowDeleteConfirm(true);
  };

  const confirmDeleteTask = () => {
    if (taskToDelete) {
      localStorageService.deleteTask(taskToDelete.id);
      setShowDeleteConfirm(false);
      setTaskToDelete(null);
      loadTasks();
    }
  };

  const handleViewDocument = (task) => {
    // Open mock document link in new tab
    window.open('https://example.com/mock-doc', '_blank');
  };

  const handleScheduleMeeting = (task) => {
    alert(`Scheduling meeting for task: ${task.title}`);
  };

  const handleViewGitHub = (task) => {
    // Open mock GitHub repo in new tab
    window.open('https://github.com/mockuser/mockrepo', '_blank');
  };

  const handleAssignMember = (task) => {
    const newAssignee = prompt('Enter new assignee name:', task.assignee);
    if (newAssignee && newAssignee.trim()) {
      localStorageService.updateTask(task.id, { assignee: newAssignee.trim() });
      loadTasks();
    }
  };

  const handleAddNote = (task) => {
    const note = prompt('Add a note for this task:', '');
    if (note && note.trim()) {
      const notes = task.notes || [];
      notes.push({
        id: Date.now(),
        text: note.trim(),
        createdAt: new Date().toISOString()
      });
      localStorageService.updateTask(task.id, { notes });
      loadTasks();
    }
  };

  const handleToggleLocalComplete = (taskId) => {
    // First, complete the task in localStorage
    const updatedTask = localStorageService.completeTask(taskId);
    if (updatedTask) {
      // Add to timeline
      localStorageService.addTimelineItem({
        type: 'task_completed',
        title: updatedTask.title,
        description: `Task "${updatedTask.title}" was completed`,
        project: 'all',
        department: 'engineering',
        user: updatedTask.assignee,
        priority: updatedTask.priority,
        hasDocument: false,
        hasMeeting: false,
        hasGitHub: false,
        members: [updatedTask.assignee]
      });
      
      // Reload tasks to update the UI
      loadTasks();
      
      // Show success message
      setSuccessMessage(`Task "${updatedTask.title}" completed successfully!`);
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 3000);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Pending':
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

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'High':
        return (
          <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        );
      case 'Medium':
        return (
          <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        );
      case 'Low':
        return (
          <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Success Message */}
      {showSuccessMessage && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>{successMessage}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
        <p className="text-gray-600 mt-2">Manage your assigned and completed tasks</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('assigned')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'assigned'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Assigned Tasks ({tasks.length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'completed'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Completed Tasks ({completedTasks.length})
          </button>
        </nav>
      </div>

      {/* Assigned Tasks */}
      {activeTab === 'assigned' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Assigned Tasks</h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {tasks.length === 0 ? (
              <div className="p-6 text-center">
                <p className="text-gray-500">No assigned tasks.</p>
              </div>
            ) : (
              tasks.map((task) => {
                return (
                  <div 
                    key={task.id} 
                    className="p-6 hover:bg-gray-50 transition-colors duration-200 group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-medium text-gray-900">
                            {task.title}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                            {task.status}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>Deadline: {task.deadline}</span>
                          <span>Assigned to: {task.assignee}</span>
                        </div>
                      </div>

                      {/* Hover Icons */}
                      <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button 
                          onClick={() => handleViewDocument(task)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                          title="View Document"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </button>
                        <button 
                          onClick={() => handleViewGitHub(task)}
                          className="p-2 text-gray-400 hover:text-gray-800 hover:bg-gray-100 rounded-lg"
                          title="View on GitHub"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                          </svg>
                        </button>
                        <button 
                          onClick={() => handleToggleLocalComplete(task.id)}
                          className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200"
                          title="Mark Complete"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {activeTab === 'completed' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Completed Tasks</h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {completedTasks.length === 0 ? (
              <div className="p-6 text-center">
                <p className="text-gray-500">No completed tasks yet.</p>
              </div>
            ) : (
              completedTasks.map((task) => (
                <div key={task.id} className="p-6 hover:bg-gray-50 transition-colors duration-200 group bg-green-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-medium text-green-700 line-through">{task.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </span>
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Completed
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>Completed: {task.completedAt ? new Date(task.completedAt).toLocaleDateString() : 'Unknown'}</span>
                        <span>by {task.assignee}</span>
                      </div>
                    </div>

                    {/* Hover Icons */}
                    <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button 
                        onClick={() => handleViewDocument(task)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="View Document"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </button>
                      <button 
                        onClick={() => handleViewGitHub(task)}
                        className="p-2 text-gray-400 hover:text-gray-800 hover:bg-gray-100 rounded-lg"
                        title="View on GitHub"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Edit Task Modal */}
      {showEditModal && editingTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Edit Task</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Task Title</label>
                <input
                  type="text"
                  value={editingTask.title}
                  onChange={(e) => setEditingTask({...editingTask, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
                <input
                  type="date"
                  value={editingTask.deadline}
                  onChange={(e) => setEditingTask({...editingTask, deadline: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                <select
                  value={editingTask.priority}
                  onChange={(e) => setEditingTask({...editingTask, priority: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Assignee</label>
                <input
                  type="text"
                  value={editingTask.assignee}
                  onChange={(e) => setEditingTask({...editingTask, assignee: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => handleSaveTask(editingTask)}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200"
              >
                Save Changes
              </button>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingTask(null);
                }}
                className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && taskToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Delete Task</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete "{taskToDelete.title}"? This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={confirmDeleteTask}
                className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors duration-200"
              >
                Delete
              </button>
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setTaskToDelete(null);
                }}
                className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks; 