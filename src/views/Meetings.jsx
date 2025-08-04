import React, { useState, useEffect } from 'react';
import { localStorageService } from '../services/localStorageService';

const Meetings = () => {
  const [activeTab, setActiveTab] = useState('ongoing');
  const [meetings, setMeetings] = useState({ ongoing: [], upcoming: [], history: [] });
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newMeeting, setNewMeeting] = useState({
    name: '',
    host: '',
    participants: 1,
    date: '',
    time: '',
    duration: '30 minutes',
    type: 'Daily'
  });

  // Load meetings from localStorage
  useEffect(() => {
    loadMeetings();
    // Add mock historical meetings if they don't exist
    addMockHistoricalMeetings();
  }, []);

  const loadMeetings = () => {
    const meetingsData = localStorageService.getMeetings();
    setMeetings(meetingsData);
  };

  const addMockHistoricalMeetings = () => {
    const existingMeetings = localStorageService.getMeetings();
    const mockHistoricalMeetings = [
      {
        id: Date.now() + 1,
        name: 'Q4 Planning Session',
        host: 'Sarah Smith',
        date: '2024-01-15',
        time: '10:00',
        duration: '2 hours',
        type: 'Planning',
        status: 'Completed',
        participants: 8,
        hasDocument: true,
        hasRecording: true,
        documents: [
          { name: 'Q4_Planning_Agenda.pdf', url: '/docs/q4-planning-agenda.pdf' },
          { name: 'Budget_Allocation.xlsx', url: '/docs/budget-allocation.xlsx' },
          { name: 'Goals_Summary.docx', url: '/docs/goals-summary.docx' }
        ],
        recordings: [
          { name: 'Q4_Planning_Recording.mp4', url: '/recordings/q4-planning.mp4' },
          { name: 'Budget_Discussion.mp3', url: '/recordings/budget-discussion.mp3' }
        ],
        members: ['Sarah Smith', 'John Doe', 'Mike Johnson', 'Emma Wilson', 'Alex Brown', 'David Lee', 'Lisa Chen', 'Tom Anderson']
      },
      {
        id: Date.now() + 2,
        name: 'Technical Architecture Review',
        host: 'John Doe',
        date: '2024-01-12',
        time: '14:30',
        duration: '1.5 hours',
        type: 'Technical',
        status: 'Completed',
        participants: 5,
        hasDocument: true,
        hasRecording: true,
        documents: [
          { name: 'Architecture_Diagram.pdf', url: '/docs/architecture-diagram.pdf' },
          { name: 'Technical_Specifications.docx', url: '/docs/technical-specs.docx' },
          { name: 'Performance_Analysis.xlsx', url: '/docs/performance-analysis.xlsx' }
        ],
        recordings: [
          { name: 'Architecture_Review.mp4', url: '/recordings/architecture-review.mp4' }
        ],
        members: ['John Doe', 'Alex Brown', 'David Lee', 'Mike Johnson', 'Tom Anderson']
      },
      {
        id: Date.now() + 3,
        name: 'Design System Workshop',
        host: 'Emma Wilson',
        date: '2024-01-10',
        time: '09:00',
        duration: '3 hours',
        type: 'Design',
        status: 'Completed',
        participants: 6,
        hasDocument: true,
        hasRecording: false,
        documents: [
          { name: 'Design_System_Guide.pdf', url: '/docs/design-system-guide.pdf' },
          { name: 'Component_Library.fig', url: '/docs/component-library.fig' },
          { name: 'Brand_Guidelines.pdf', url: '/docs/brand-guidelines.pdf' }
        ],
        recordings: [],
        members: ['Emma Wilson', 'Lisa Chen', 'Alex Brown', 'Sarah Smith', 'Mike Johnson', 'David Lee']
      },
      {
        id: Date.now() + 4,
        name: 'Sprint Retrospective',
        host: 'Mike Johnson',
        date: '2024-01-08',
        time: '16:00',
        duration: '1 hour',
        type: 'Sprint',
        status: 'Completed',
        participants: 7,
        hasDocument: true,
        hasRecording: true,
        documents: [
          { name: 'Sprint_Retro_Notes.docx', url: '/docs/sprint-retro-notes.docx' },
          { name: 'Action_Items.xlsx', url: '/docs/action-items.xlsx' }
        ],
        recordings: [
          { name: 'Sprint_Retrospective.mp4', url: '/recordings/sprint-retro.mp4' }
        ],
        members: ['Mike Johnson', 'John Doe', 'Alex Brown', 'David Lee', 'Emma Wilson', 'Sarah Smith', 'Tom Anderson']
      },
      {
        id: Date.now() + 5,
        name: 'Client Presentation',
        host: 'Sarah Smith',
        date: '2024-01-05',
        time: '11:00',
        duration: '1 hour',
        type: 'External',
        status: 'Completed',
        participants: 4,
        hasDocument: true,
        hasRecording: true,
        documents: [
          { name: 'Client_Presentation.pdf', url: '/docs/client-presentation.pdf' },
          { name: 'Project_Status_Report.docx', url: '/docs/project-status-report.docx' }
        ],
        recordings: [
          { name: 'Client_Presentation.mp4', url: '/recordings/client-presentation.mp4' }
        ],
        members: ['Sarah Smith', 'Emma Wilson', 'Lisa Chen', 'John Doe']
      },
      {
        id: Date.now() + 6,
        name: 'Code Review Session',
        host: 'Alex Brown',
        date: '2024-01-03',
        time: '15:30',
        duration: '45 minutes',
        type: 'Technical',
        status: 'Completed',
        participants: 3,
        hasDocument: false,
        hasRecording: true,
        documents: [],
        recordings: [
          { name: 'Code_Review_Session.mp4', url: '/recordings/code-review.mp4' }
        ],
        members: ['Alex Brown', 'John Doe', 'David Lee']
      },
      {
        id: Date.now() + 7,
        name: 'Marketing Strategy Meeting',
        host: 'Lisa Chen',
        date: '2024-01-02',
        time: '13:00',
        duration: '1.5 hours',
        type: 'Strategy',
        status: 'Completed',
        participants: 5,
        hasDocument: true,
        hasRecording: false,
        documents: [
          { name: 'Marketing_Strategy.pdf', url: '/docs/marketing-strategy.pdf' },
          { name: 'Campaign_Timeline.xlsx', url: '/docs/campaign-timeline.xlsx' }
        ],
        recordings: [],
        members: ['Lisa Chen', 'Sarah Smith', 'Emma Wilson', 'Mike Johnson', 'Tom Anderson']
      }
    ];

    // Only add meetings that don't already exist
    const existingMeetingNames = existingMeetings.history.map(m => m.name);
    const meetingsToAdd = mockHistoricalMeetings.filter(meeting => 
      !existingMeetingNames.includes(meeting.name)
    );
    
    meetingsToAdd.forEach(meeting => {
      localStorageService.addMeeting(meeting, 'history');
    });
  };

  const handleCreateMeeting = () => {
    if (newMeeting.name && newMeeting.host && newMeeting.date && newMeeting.time) {
      localStorageService.addMeeting(newMeeting, 'upcoming');
      setShowCreateModal(false);
      setNewMeeting({
        name: '',
        host: '',
        participants: 1,
        date: '',
        time: '',
        duration: '30 minutes',
        type: 'Daily'
      });
      loadMeetings();
    } else {
      alert('Please fill in all required fields');
    }
  };

  const handleJoinMeeting = (meeting) => {
    if (activeTab === 'upcoming') {
      // Start the meeting
      const startedMeeting = localStorageService.startMeeting(meeting.id);
      if (startedMeeting) {
        alert(`Joining meeting: ${meeting.name}`);
        loadMeetings();
      }
    } else if (activeTab === 'ongoing') {
      // Join ongoing meeting
      alert(`Joining ongoing meeting: ${meeting.name}`);
    }
  };

  const handleViewDocument = (meeting) => {
    if (meeting.documents && meeting.documents.length > 0) {
      const documentList = meeting.documents.map(doc => `${doc.name}`).join('\n');
      alert(`Documents for meeting: ${meeting.name}\n\n${documentList}\n\nClick to view documents.`);
    } else {
      alert(`No documents available for meeting: ${meeting.name}`);
    }
  };

  const handleViewRecording = (meeting) => {
    if (meeting.recordings && meeting.recordings.length > 0) {
      const recordingList = meeting.recordings.map(rec => `${rec.name}`).join('\n');
      alert(`Recordings for meeting: ${meeting.name}\n\n${recordingList}\n\nClick to view recordings.`);
    } else {
      alert(`No recordings available for meeting: ${meeting.name}`);
    }
  };

  const getMeetingTypeColor = (type) => {
    switch (type) {
      case 'Daily':
        return 'bg-blue-100 text-blue-800';
      case 'External':
        return 'bg-purple-100 text-purple-800';
      case 'Sprint':
        return 'bg-green-100 text-green-800';
      case 'Technical':
        return 'bg-orange-100 text-orange-800';
      case 'Planning':
        return 'bg-indigo-100 text-indigo-800';
      case 'Design':
        return 'bg-pink-100 text-pink-800';
      case 'Strategy':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Progress':
        return 'bg-green-100 text-green-800';
      case 'Scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'Completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Meetings</h1>
          <p className="text-gray-600 mt-2">Manage your meetings and collaborations</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span>Create Meeting</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('ongoing')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'ongoing'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Ongoing ({meetings.ongoing.length})
          </button>
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'upcoming'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Upcoming ({meetings.upcoming.length})
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'history'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            History ({meetings.history.length})
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'ongoing' && (
        <div className="space-y-4">
          {meetings.ongoing.length === 0 ? (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No ongoing meetings</h3>
              <p className="mt-1 text-sm text-gray-500">There are no meetings currently in progress.</p>
            </div>
          ) : (
            meetings.ongoing.map((meeting) => (
              <div key={meeting.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{meeting.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(meeting.status)}`}>
                        {meeting.status}
                      </span>
                    </div>
                    <div className="flex items-center space-x-6 text-sm text-gray-600">
                      <span>Host: {meeting.host}</span>
                      <span>{meeting.participants} participants</span>
                      <span>Started: {meeting.startTime}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button 
                      onClick={() => handleJoinMeeting(meeting)}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      <span>Join</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'upcoming' && (
        <div className="space-y-4">
          {meetings.upcoming.length === 0 ? (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No upcoming meetings</h3>
              <p className="mt-1 text-sm text-gray-500">There are no meetings scheduled.</p>
            </div>
          ) : (
            meetings.upcoming.map((meeting) => (
              <div key={meeting.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{meeting.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMeetingTypeColor(meeting.type)}`}>
                        {meeting.type}
                      </span>
                    </div>
                    <div className="flex items-center space-x-6 text-sm text-gray-600">
                      <span>Host: {meeting.host}</span>
                      <span>Date: {meeting.date}</span>
                      <span>Time: {meeting.time}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button 
                      onClick={() => handleJoinMeeting(meeting)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>Join</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Meeting History</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Meeting Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Host
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Members
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Duration
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Documents
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Recording
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {meetings.history.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-4 text-center text-gray-500">
                      No meeting history available.
                    </td>
                  </tr>
                ) : (
                  meetings.history.map((meeting) => (
                    <tr key={meeting.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{meeting.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{meeting.date}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{meeting.host}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex -space-x-2">
                          {meeting.members && meeting.members.slice(0, 3).map((member, index) => (
                            <div key={index} className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center border-2 border-white">
                              <span className="text-xs font-medium text-gray-600">{member.split(' ').map(n => n[0]).join('')}</span>
                            </div>
                          ))}
                          {meeting.members && meeting.members.length > 3 && (
                            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center border-2 border-white">
                              <span className="text-xs font-medium text-gray-500">+{meeting.members.length - 3}</span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{meeting.duration}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {meeting.hasDocument ? (
                          <a 
                            href={`https://example.com/document/${meeting.id}`}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-500 hover:text-blue-600 transition-colors duration-200"
                            title="View Documents"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                              <polyline points="14,2 14,8 20,8" />
                              <line x1="16" y1="13" x2="8" y2="13" />
                              <line x1="16" y1="17" x2="8" y2="17" />
                              <polyline points="10,9 9,9 8,9" />
                            </svg>
                          </a>
                        ) : (
                          <svg className="w-5 h-5 text-gray-400 cursor-not-allowed" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                            <polyline points="14,2 14,8 20,8" />
                            <line x1="16" y1="13" x2="8" y2="13" />
                            <line x1="16" y1="17" x2="8" y2="17" />
                            <polyline points="10,9 9,9 8,9" />
                          </svg>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {meeting.hasRecording ? (
                          <a 
                            href={`https://example.com/recording/${meeting.id}`}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-500 hover:text-blue-600 transition-colors duration-200"
                            title="View Recordings"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m22 8-6 4 6 4V8Z" />
                              <rect width="14" height="12" x="2" y="6" rx="2" ry="2" />
                            </svg>
                          </a>
                        ) : (
                          <svg className="w-5 h-5 text-gray-400 cursor-not-allowed" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m22 8-6 4 6 4V8Z" />
                            <rect width="14" height="12" x="2" y="6" rx="2" ry="2" />
                          </svg>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create Meeting Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Meeting</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Name *</label>
                <input
                  type="text"
                  value={newMeeting.name}
                  onChange={(e) => setNewMeeting({...newMeeting, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter meeting name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Host *</label>
                <input
                  type="text"
                  value={newMeeting.host}
                  onChange={(e) => setNewMeeting({...newMeeting, host: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter host name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                <input
                  type="date"
                  value={newMeeting.date}
                  onChange={(e) => setNewMeeting({...newMeeting, date: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time *</label>
                <input
                  type="time"
                  value={newMeeting.time}
                  onChange={(e) => setNewMeeting({...newMeeting, time: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                <select
                  value={newMeeting.duration}
                  onChange={(e) => setNewMeeting({...newMeeting, duration: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="15 minutes">15 minutes</option>
                  <option value="30 minutes">30 minutes</option>
                  <option value="45 minutes">45 minutes</option>
                  <option value="1 hour">1 hour</option>
                  <option value="1.5 hours">1.5 hours</option>
                  <option value="2 hours">2 hours</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  value={newMeeting.type}
                  onChange={(e) => setNewMeeting({...newMeeting, type: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Daily">Daily</option>
                  <option value="External">External</option>
                  <option value="Sprint">Sprint</option>
                  <option value="Technical">Technical</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Participants</label>
                <input
                  type="number"
                  min="1"
                  value={newMeeting.participants}
                  onChange={(e) => setNewMeeting({...newMeeting, participants: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button
                onClick={handleCreateMeeting}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200"
              >
                Create Meeting
              </button>
              <button
                onClick={() => setShowCreateModal(false)}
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

export default Meetings; 