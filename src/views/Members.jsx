import React, { useState, useEffect } from 'react';
import { localStorageService } from '../services/localStorageService';

const Members = () => {
  const [selectedProject, setSelectedProject] = useState('all');
  const [selectedMember, setSelectedMember] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [chatMember, setChatMember] = useState(null);
  const [chatMessage, setChatMessage] = useState('');
  const [members, setMembers] = useState([]);

  // Load members from localStorage
  useEffect(() => {
    loadMembers();
    // Add more mock members if they don't exist
    addMockMembers();
  }, []);

  const loadMembers = () => {
    const membersData = localStorageService.getMembers();
    setMembers(membersData);
  };

  const addMockMembers = () => {
    const existingMembers = localStorageService.getMembers();
    const mockMembers = [
      {
        id: Date.now() + 1,
        name: 'Rachel Green',
        role: 'Senior Frontend Developer',
        department: 'Engineering',
        avatar: 'RG',
        email: 'rachel.green@company.com',
        discord: 'rachel_green#1234',
        linkedin: 'linkedin.com/in/rachelgreen',
        phone: '+1 (555) 111-2222',
        bio: 'Experienced frontend developer with expertise in React, Vue.js, and modern CSS frameworks. Passionate about creating intuitive user experiences.',
        joinDate: '2023-06-15',
        tasksCompleted: 45,
        currentTasks: 3,
        skills: ['React', 'Vue.js', 'TypeScript', 'CSS3', 'SASS', 'Webpack'],
        projects: ['ecommerce', 'mobile']
      },
      {
        id: Date.now() + 2,
        name: 'Michael Scott',
        role: 'DevOps Engineer',
        department: 'Engineering',
        avatar: 'MS',
        email: 'michael.scott@company.com',
        discord: 'michael_scott#5678',
        linkedin: 'linkedin.com/in/michaelscott',
        phone: '+1 (555) 222-3333',
        bio: 'DevOps specialist focused on CI/CD pipelines, cloud infrastructure, and automation. Expert in AWS, Docker, and Kubernetes.',
        joinDate: '2023-08-20',
        tasksCompleted: 38,
        currentTasks: 2,
        skills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'Linux'],
        projects: ['api', 'ecommerce']
      },
      {
        id: Date.now() + 3,
        name: 'Pam Beesly',
        role: 'UX/UI Designer',
        department: 'Design',
        avatar: 'PB',
        email: 'pam.beesly@company.com',
        discord: 'pam_beesly#9012',
        linkedin: 'linkedin.com/in/pambeesly',
        phone: '+1 (555) 333-4444',
        bio: 'Creative designer with a passion for user-centered design. Specializes in creating beautiful and functional interfaces.',
        joinDate: '2023-09-10',
        tasksCompleted: 52,
        currentTasks: 4,
        skills: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping', 'User Research', 'Design Systems'],
        projects: ['mobile', 'website']
      },
      {
        id: Date.now() + 4,
        name: 'Dwight Schrute',
        role: 'Backend Developer',
        department: 'Engineering',
        avatar: 'DS',
        email: 'dwight.schrute@company.com',
        discord: 'dwight_schrute#3456',
        linkedin: 'linkedin.com/in/dwightschrute',
        phone: '+1 (555) 444-5555',
        bio: 'Backend developer with strong focus on performance and security. Expert in Node.js, Python, and database optimization.',
        joinDate: '2023-07-05',
        tasksCompleted: 41,
        currentTasks: 3,
        skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL'],
        projects: ['api', 'ecommerce']
      },
      {
        id: Date.now() + 5,
        name: 'Angela Martin',
        role: 'QA Engineer',
        department: 'Engineering',
        avatar: 'AM',
        email: 'angela.martin@company.com',
        discord: 'angela_martin#7890',
        linkedin: 'linkedin.com/in/angelamartin',
        phone: '+1 (555) 555-6666',
        bio: 'Quality assurance specialist with expertise in automated testing and quality processes. Ensures software reliability.',
        joinDate: '2023-10-15',
        tasksCompleted: 67,
        currentTasks: 5,
        skills: ['Selenium', 'Jest', 'Cypress', 'Manual Testing', 'Test Planning', 'Bug Tracking'],
        projects: ['all']
      },
      {
        id: Date.now() + 6,
        name: 'Kevin Malone',
        role: 'Database Administrator',
        department: 'Engineering',
        avatar: 'KM',
        email: 'kevin.malone@company.com',
        discord: 'kevin_malone#2345',
        linkedin: 'linkedin.com/in/kevinmalone',
        phone: '+1 (555) 666-7777',
        bio: 'Database expert specializing in performance tuning, backup strategies, and data security.',
        joinDate: '2023-11-01',
        tasksCompleted: 29,
        currentTasks: 2,
        skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Database Design', 'Performance Tuning'],
        projects: ['api', 'ecommerce']
      },
      {
        id: Date.now() + 7,
        name: 'Oscar Martinez',
        role: 'Product Manager',
        department: 'Product',
        avatar: 'OM',
        email: 'oscar.martinez@company.com',
        discord: 'oscar_martinez#6789',
        linkedin: 'linkedin.com/in/oscarmartinez',
        phone: '+1 (555) 777-8888',
        bio: 'Product manager with strong analytical skills and user empathy. Drives product strategy and roadmap.',
        joinDate: '2023-05-20',
        tasksCompleted: 58,
        currentTasks: 4,
        skills: ['Product Strategy', 'User Research', 'Data Analysis', 'Agile', 'Stakeholder Management'],
        projects: ['mobile', 'ecommerce']
      },
      {
        id: Date.now() + 8,
        name: 'Kelly Kapoor',
        role: 'Marketing Specialist',
        department: 'Marketing',
        avatar: 'KK',
        email: 'kelly.kapoor@company.com',
        discord: 'kelly_kapoor#0123',
        linkedin: 'linkedin.com/in/kellykapoor',
        phone: '+1 (555) 888-9999',
        bio: 'Marketing professional with expertise in digital marketing, social media, and brand management.',
        joinDate: '2023-12-01',
        tasksCompleted: 34,
        currentTasks: 3,
        skills: ['Digital Marketing', 'Social Media', 'Content Creation', 'SEO', 'Analytics', 'Brand Management'],
        projects: ['website', 'mobile']
      }
    ];

    // Only add members that don't already exist
    const existingMemberNames = existingMembers.map(m => m.name);
    const membersToAdd = mockMembers.filter(member => 
      !existingMemberNames.includes(member.name)
    );
    
    membersToAdd.forEach(member => {
      localStorageService.addMember(member);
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

  const getDepartmentColor = (department) => {
    switch (department) {
      case 'Engineering':
        return 'bg-blue-100 text-blue-800';
      case 'Design':
        return 'bg-purple-100 text-purple-800';
      case 'Product':
        return 'bg-green-100 text-green-800';
      case 'Marketing':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleColor = (role) => {
    if (role.includes('Senior')) return 'bg-indigo-100 text-indigo-800';
    if (role.includes('Manager')) return 'bg-yellow-100 text-yellow-800';
    if (role.includes('Engineer')) return 'bg-blue-100 text-blue-800';
    if (role.includes('Designer')) return 'bg-purple-100 text-purple-800';
    if (role.includes('Specialist')) return 'bg-green-100 text-green-800';
    if (role.includes('Administrator')) return 'bg-red-100 text-red-800';
    return 'bg-gray-100 text-gray-800';
  };

  // Filter members based on selected project
  const filteredMembers = members.filter(member => {
    if (selectedProject === 'all') return true;
    return member.projects && member.projects.includes(selectedProject);
  });

  const openProfile = (member) => {
    setSelectedMember(member);
    setShowProfile(true);
  };

  const closeProfile = () => {
    setShowProfile(false);
    setSelectedMember(null);
  };

  const handleEmailClick = (email) => {
    window.open(`mailto:${email}`, '_blank');
  };

  const handleDiscordClick = (discord) => {
    alert(`Discord username: ${discord}\nYou can copy this to add them on Discord.`);
  };

  const handleLinkedInClick = (linkedin) => {
    window.open(`https://${linkedin}`, '_blank');
  };

  const handleChatClick = (member) => {
    setChatMember(member);
    setShowChatModal(true);
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      alert(`Message sent to ${chatMember.name}: "${chatMessage}"`);
      setChatMessage('');
      setShowChatModal(false);
      setChatMember(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Member Directory</h1>
        <p className="text-gray-600 mt-2">Connect with your team members and view their profiles</p>
      </div>

      {/* Project Filter */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Filter by Project:</label>
          <select
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
          <span className="text-sm text-gray-500">
            {filteredMembers.length} member{filteredMembers.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredMembers.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No members found</h3>
            <p className="mt-1 text-sm text-gray-500">No members match the selected project filter.</p>
          </div>
        ) : (
          filteredMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-lg font-semibold text-blue-600">{member.avatar}</span>
                  </div>
                  <div>
                    <button
                      onClick={() => openProfile(member)}
                      className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-200"
                    >
                      {member.name}
                    </button>
                    <p className="text-sm text-gray-600">{member.role}</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleChatClick(member)}
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                  title="Send Message"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDepartmentColor(member.department)}`}>
                    {member.department}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(member.role)}`}>
                    {member.role.split(' ')[0]}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{member.tasksCompleted} tasks completed</span>
                  <span>{member.currentTasks} active</span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {member.skills && member.skills.slice(0, 3).map((skill, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                      {skill}
                    </span>
                  ))}
                  {member.skills && member.skills.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                      +{member.skills.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Profile Modal */}
      {showProfile && selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-semibold text-blue-600">{selectedMember.avatar}</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedMember.name}</h2>
                    <p className="text-lg text-gray-600">{selectedMember.role}</p>
                    <p className="text-sm text-gray-500">Joined {new Date(selectedMember.joinDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <button
                  onClick={closeProfile}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Bio */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">About</h3>
                <p className="text-gray-600">{selectedMember.bio}</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-blue-600">{selectedMember.tasksCompleted}</div>
                  <div className="text-sm text-gray-600">Tasks Completed</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-green-600">{selectedMember.currentTasks}</div>
                  <div className="text-sm text-gray-600">Current Tasks</div>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedMember.skills && selectedMember.skills.map((skill, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contact Links */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Contact</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => handleEmailClick(selectedMember.email)}
                    className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200 w-full text-left"
                  >
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-gray-700">{selectedMember.email}</span>
                  </button>
                  <button
                    onClick={() => handleDiscordClick(selectedMember.discord)}
                    className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200 w-full text-left"
                  >
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span className="text-gray-700">{selectedMember.discord}</span>
                  </button>
                  <button
                    onClick={() => handleLinkedInClick(selectedMember.linkedin)}
                    className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200 w-full text-left"
                  >
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    <span className="text-gray-700">LinkedIn Profile</span>
                  </button>
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Current Projects</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedMember.projects && selectedMember.projects.map((projectId) => {
                    const project = projects.find(p => p.id === projectId);
                    return project ? (
                      <span key={projectId} className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                        {project.name}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chat Modal */}
      {showChatModal && chatMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-semibold text-blue-600">{chatMember.avatar}</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Chat with {chatMember.name}</h3>
                  <p className="text-sm text-gray-500">{chatMember.role}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowChatModal(false);
                  setChatMember(null);
                  setChatMessage('');
                }}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Chat Messages Area */}
            <div className="bg-gray-50 rounded-lg p-4 mb-4 h-64 overflow-y-auto">
              <div className="space-y-3">
                <div className="flex justify-end">
                  <div className="bg-blue-500 text-white rounded-lg px-3 py-2 max-w-xs">
                    <p className="text-sm">Hi {chatMember.name}! How are you doing?</p>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-white text-gray-800 rounded-lg px-3 py-2 max-w-xs">
                    <p className="text-sm">Hello! I'm doing great, thanks for asking. How can I help you today?</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Message Input */}
            <div className="flex space-x-2">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button
                onClick={handleSendMessage}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Members; 