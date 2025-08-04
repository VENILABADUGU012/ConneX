// Gemini AI Service for handling AI interactions
class GeminiAIService {
  constructor() {
    // You'll need to replace this with your actual Gemini API key
    this.apiKey = process.env.REACT_APP_GEMINI_API_KEY || 'YOUR_GEMINI_API_KEY';
    this.baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
  }

  // Generate AI response using Gemini API
  async generateResponse(userMessage, context = {}) {
    try {
      // Prepare the context for the AI
      const contextPrompt = this.buildContextPrompt(context);
      const fullPrompt = `${contextPrompt}\n\nUser: ${userMessage}\n\nAssistant:`;

      const response = await fetch(`${this.baseUrl}?key=${this.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: fullPrompt
            }]
          }],
          generationConfig: {
            temperature: 0.8, // Slightly higher for more natural, human-like responses
            topK: 50, // Increased for more diverse vocabulary
            topP: 0.9, // Balanced for creativity and accuracy
            maxOutputTokens: 2048, // Increased for more detailed, comprehensive responses
            candidateCount: 1,
            stopSequences: [],
            presencePenalty: 0.1, // Slight penalty to encourage more diverse responses
            frequencyPenalty: 0.1, // Slight penalty to reduce repetition
          },
          safetySettings: [
            {
              category: "HARM_CATEGORY_HARASSMENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_HATE_SPEECH",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_DANGEROUS_CONTENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            }
          ]
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        return data.candidates[0].content.parts[0].text;
      } else {
        throw new Error('Invalid response format from Gemini API');
      }
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      // Fallback to mock response if API fails
      return this.generateMockResponse(userMessage, context);
    }
  }

  // Enhanced context prompt with detailed data analysis
  buildContextPrompt(context) {
    const { tasks = [], projects = [], meetings = {}, members = [] } = context;
    
    let prompt = `You are a highly intelligent and human-like AI assistant for "conneX". You respond like a seasoned project manager who gives concise, accurate, and practical advice.

CORE APPROACH:
- Be direct and to the point - no fluff
- Give only the essential information needed
- Use natural, conversational language
- Show empathy but stay focused on solutions
- Provide actionable advice in 2-3 sentences max
- Be 100% accurate with data and recommendations

RESPONSE STYLE:
- Keep responses short and punchy
- Use "you" naturally to create connection
- Focus on the most important details only
- Give specific, actionable next steps
- Avoid unnecessary explanations

ANALYSIS APPROACH:
- Identify the core issue quickly
- Provide the most relevant solution
- Use precise data and numbers
- Give clear, direct recommendations

CURRENT WORK CONTEXT:`;

    // Detailed task analysis
    if (tasks.length > 0) {
      const pendingTasks = tasks.filter(t => t.status !== 'Completed');
      const completedTasks = tasks.filter(t => t.status === 'Completed');
      const overdueTasks = tasks.filter(t => {
        if (t.status === 'Completed' || !t.dueDate) return false;
        return new Date(t.dueDate) < new Date();
      });
      const highPriorityTasks = pendingTasks.filter(t => t.priority === 'High');
      const mediumPriorityTasks = pendingTasks.filter(t => t.priority === 'Medium');
      
      prompt += `\n\nTASK ANALYSIS:
- Total Tasks: ${tasks.length}
- Pending: ${pendingTasks.length}
- Completed: ${completedTasks.length}
- Overdue: ${overdueTasks.length}
- High Priority: ${highPriorityTasks.length}
- Medium Priority: ${mediumPriorityTasks.length}`;

      if (pendingTasks.length > 0) {
        const nextDeadline = pendingTasks.sort((a, b) => new Date(a.dueDate || '9999') - new Date(b.dueDate || '9999'))[0];
        prompt += `\n- Next Deadline: "${nextDeadline.title}" (${nextDeadline.dueDate || 'No date set'})`;
      }

      if (overdueTasks.length > 0) {
        prompt += `\n- Overdue Tasks: ${overdueTasks.map(t => `"${t.title}"`).join(', ')}`;
      }
    }

    // Detailed project analysis
    if (projects.length > 0) {
      const activeProjects = projects.filter(p => p.status === 'In Progress');
      const completedProjects = projects.filter(p => p.status === 'Completed');
      const planningProjects = projects.filter(p => p.status === 'Planning');
      
      prompt += `\n\nPROJECT ANALYSIS:
- Total Projects: ${projects.length}
- Active: ${activeProjects.length}
- Completed: ${completedProjects.length}
- Planning: ${planningProjects.length}`;

      if (activeProjects.length > 0) {
        const avgProgress = activeProjects.reduce((sum, p) => sum + (p.progress || 0), 0) / activeProjects.length;
        prompt += `\n- Average Progress: ${Math.round(avgProgress)}%`;
        
        activeProjects.forEach(project => {
          prompt += `\n- "${project.name}": ${project.progress}% complete, Priority: ${project.priority}`;
        });
      }
    }

    // Meeting analysis
    if (meetings.upcoming && meetings.upcoming.length > 0) {
      const today = new Date().toISOString().split('T')[0];
      const todayMeetings = meetings.upcoming.filter(m => m.date === today);
      const tomorrowMeetings = meetings.upcoming.filter(m => m.date === new Date(Date.now() + 24*60*60*1000).toISOString().split('T')[0]);
      
      prompt += `\n\nMEETING SCHEDULE:
- Total Upcoming: ${meetings.upcoming.length}
- Today: ${todayMeetings.length}
- Tomorrow: ${tomorrowMeetings.length}`;

      if (todayMeetings.length > 0) {
        prompt += `\n- Today's Meetings: ${todayMeetings.map(m => `"${m.title}" at ${m.time}`).join(', ')}`;
      }
    }

    // Team analysis
    if (members.length > 0) {
      prompt += `\n\nTEAM COMPOSITION:
- Total Members: ${members.length}
- Team: ${members.map(m => m.name).join(', ')}`;
    }

    // Performance metrics
    if (tasks.length > 0) {
      const completionRate = tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'Completed').length / tasks.length) * 100) : 0;
      prompt += `\n\nPERFORMANCE METRICS:
- Task Completion Rate: ${completionRate}%
- Active Projects: ${projects.filter(p => p.status === 'In Progress').length}
- Team Productivity: ${members.length > 0 ? 'Good' : 'No team data'}`;
    }

    prompt += `\n\nRESPONSE GUIDELINES:
1. **Be Concise**: Keep responses under 3 sentences
2. **Be Accurate**: Use exact data and precise recommendations
3. **Be Direct**: Give only the essential information needed
4. **Be Human**: Use natural, conversational language
5. **Be Actionable**: Provide specific next steps
6. **Be Focused**: Answer only what was asked

Remember: Short, accurate, and helpful - that's what matters.`;

    return prompt;
  }

  // Enhanced mock response generator with human-like, accurate analysis
  generateMockResponse(userMessage, context) {
    const message = userMessage.toLowerCase();
    const { tasks = [], projects = [], meetings = {}, members = [] } = context;

    // Comprehensive task analysis with human-like insights
    const pendingTasks = tasks.filter(task => task.status !== 'Completed');
    const overdueTasks = tasks.filter(task => {
      if (task.status === 'Completed' || !task.dueDate) return false;
      return new Date(task.dueDate) < new Date();
    });
    const highPriorityTasks = pendingTasks.filter(task => task.priority === 'High');
    const mediumPriorityTasks = pendingTasks.filter(task => task.priority === 'Medium');
    const completionRate = tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'Completed').length / tasks.length) * 100) : 0;

    // Advanced project analysis with performance insights
    const activeProjects = projects.filter(project => project.status === 'In Progress');
    const completedProjects = projects.filter(project => project.status === 'Completed');
    const avgProgress = activeProjects.length > 0 ? Math.round(activeProjects.reduce((sum, p) => sum + (p.progress || 0), 0) / activeProjects.length) : 0;

    // Detailed meeting analysis with preparation insights
    const today = new Date().toISOString().split('T')[0];
    const todayMeetings = meetings.upcoming ? meetings.upcoming.filter(meeting => meeting.date === today) : [];
    const tomorrowMeetings = meetings.upcoming ? meetings.upcoming.filter(meeting => meeting.date === new Date(Date.now() + 24*60*60*1000).toISOString().split('T')[0]) : [];
    const thisWeekMeetings = meetings.upcoming ? meetings.upcoming.filter(meeting => {
      const meetingDate = new Date(meeting.date);
      const weekStart = new Date();
      const weekEnd = new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1000);
      return meetingDate >= weekStart && meetingDate <= weekEnd;
    }) : [];

    if (message.includes('deadline') || message.includes('task') || message.includes('priority')) {
      if (overdueTasks.length > 0) {
        const overdueTaskNames = overdueTasks.map(t => `"${t.title}"`).join(', ');
        const daysOverdue = overdueTasks.map(t => {
          const days = Math.floor((new Date() - new Date(t.dueDate)) / (1000 * 60 * 60 * 24));
          return days;
        });
        
        return `You have ${overdueTasks.length} overdue task${overdueTasks.length > 1 ? 's' : ''} (${overdueTaskNames}). Start with the longest overdue one and update stakeholders today. Your ${completionRate}% completion rate shows you're generally on track - focus on these specific items.`;
      } else if (pendingTasks.length > 0) {
        const nextDeadline = pendingTasks.sort((a, b) => new Date(a.dueDate || '9999') - new Date(b.dueDate || '9999'))[0];
        const daysUntilDeadline = nextDeadline.dueDate ? Math.ceil((new Date(nextDeadline.dueDate) - new Date()) / (1000 * 60 * 60 * 24)) : null;
        
        return `You have ${pendingTasks.length} pending tasks (${highPriorityTasks.length} high-priority). Next deadline: "${nextDeadline.title}" ${nextDeadline.dueDate ? `(${daysUntilDeadline > 0 ? `in ${daysUntilDeadline} days` : 'today'})` : '(no date set)'}. Focus on high-priority items first - your ${completionRate}% completion rate shows good discipline.`;
      } else {
        return `All tasks completed! Your ${completionRate}% completion rate is exceptional. Use this time to plan your next batch of tasks or review completed work for insights.`;
      }
          } else if (message.includes('meeting') || message.includes('schedule')) {
        if (todayMeetings.length > 0) {
          const meetingDetails = todayMeetings.map(m => {
            const timeUntil = m.time ? `(${m.time})` : '';
            return `• "${m.title}" ${timeUntil}`;
          }).join('\n');
          
          return `You have ${todayMeetings.length} meeting${todayMeetings.length > 1 ? 's' : ''} today: ${meetingDetails.replace(/• /g, '').replace(/\n/g, ', ')}. Review agendas 15 minutes before each meeting and prepare specific questions. Tomorrow: ${tomorrowMeetings.length} meeting${tomorrowMeetings.length > 1 ? 's' : ''} scheduled.`;
        } else {
          return `No meetings today - perfect for deep work! Tackle your most challenging task in 2-3 hour chunks. Tomorrow: ${tomorrowMeetings.length} meeting${tomorrowMeetings.length > 1 ? 's' : ''} scheduled.`;
        }
          } else if (message.includes('project') || message.includes('progress')) {
        if (activeProjects.length > 0) {
          const projectDetails = activeProjects.map(p => {
            const status = p.progress < 30 ? '🚀 Getting Started' : 
                          p.progress < 70 ? '⚡ In Full Swing' : 
                          '🎯 Nearing Completion';
            return `• "${p.name}": ${p.progress}% complete (${status})`;
          }).join('\n');
          
          return `You have ${activeProjects.length} active project${activeProjects.length > 1 ? 's' : ''} with ${avgProgress}% average progress. Focus on projects below 50% completion and schedule weekly progress reviews.`;
        } else {
          return `No active projects - great time for planning! Review your ${completedProjects.length} completed projects for insights and plan your next initiatives.`;
        }
          } else if (message.includes('productivity') || message.includes('efficiency')) {
        const productivityScore = completionRate > 80 ? 'Exceptional' : 
                                completionRate > 60 ? 'Good' : 
                                completionRate > 40 ? 'Fair' : 'Needs Improvement';
        
        return `Your productivity: ${completionRate}% completion rate (${productivityScore}), ${activeProjects.length} active projects, ${thisWeekMeetings.length} meetings this week. Focus on high-priority tasks first, use Pomodoro technique (25-min sessions), and block 2-3 hours for deep work.`;
          } else if (message.includes('team') || message.includes('collaboration')) {
        const teamPerformance = completionRate > 70 ? 'Excellent' : 
                               completionRate > 50 ? 'Good' : 'Needs improvement';
        const teamSize = members.length;
        
        return `Your team: ${teamSize} member${teamSize > 1 ? 's' : ''} (${teamSize < 3 ? 'small, agile' : teamSize < 8 ? 'medium-sized' : 'larger'} team), ${activeProjects.length} active projects, ${pendingTasks.length} pending tasks. ${teamPerformance} performance (${completionRate}% completion). Focus on regular check-ins, clear expectations, and knowledge sharing.`;
    } else if (message.includes('insight') || message.includes('analysis')) {
              return `Work analysis: ${completionRate}% task completion, ${avgProgress}% project progress, ${todayMeetings.length} meetings today, ${members.length} team members. ${overdueTasks.length > 0 ? `${overdueTasks.length} overdue tasks need attention. ` : ''}${highPriorityTasks.length > 0 ? `${highPriorityTasks.length} high-priority tasks to focus on.` : ''}`;
    } else if (message.includes('github') || message.includes('repository')) {
              return `GitHub repositories available in Work section. Each project has dedicated repository links with documentation and code. Keep repositories updated and use meaningful commit messages.`;
    } else if (message.includes('documentation') || message.includes('docs')) {
              return `Project documentation available in Work section with dedicated links for each project. Keep documentation updated with code examples and regular reviews.`;
    } else if (message.includes('help') || message.includes('what can you do')) {
              return `I help with: task management (deadlines, priorities), meeting schedules, project insights, team collaboration, productivity optimization, and technical support (GitHub, documentation). Ask me anything about your work.`;
          } else {
        return `Hi! I'm your AI work assistant. I help with task management, meeting schedules, project insights, team collaboration, productivity optimization, and technical support. You have ${pendingTasks.length} pending tasks, ${activeProjects.length} active projects, ${todayMeetings.length} meetings today, and ${completionRate}% completion rate. What can I help you with?`;
      }
  }

  // Generate comprehensive project insights with risk analysis
  async generateProjectInsights(projectData) {
    const prompt = `Analyze this project comprehensively and provide detailed insights:

PROJECT DATA:
- Name: ${projectData.name}
- Status: ${projectData.status}
- Progress: ${projectData.progress}%
- Priority: ${projectData.priority}
- Team: ${projectData.team ? projectData.team.join(', ') : 'No team assigned'}
- Description: ${projectData.description || 'No description'}

Provide a detailed analysis including:
1. **Current Status Assessment** (Progress, timeline, team performance)
2. **Risk Analysis** (Potential bottlenecks, delays, resource constraints)
3. **Performance Metrics** (Progress rate, quality indicators, efficiency)
4. **Actionable Recommendations** (Specific steps to improve progress)
5. **Timeline Optimization** (Suggestions for meeting deadlines)
6. **Team Collaboration** (How to improve team coordination)

Format the response with clear sections and bullet points.`;

    return this.generateResponse(prompt, { projects: [projectData] });
  }

  // Generate advanced task recommendations with time estimation
  async generateTaskRecommendations(taskData) {
    const prompt = `Analyze this task comprehensively and provide detailed recommendations:

TASK DATA:
- Title: ${taskData.title}
- Status: ${taskData.status}
- Priority: ${taskData.priority}
- Due Date: ${taskData.dueDate}
- Description: ${taskData.description || 'No description'}
- Assignee: ${taskData.assignee || 'Unassigned'}

Provide detailed analysis including:
1. **Task Complexity Assessment** (Difficulty level, required skills, dependencies)
2. **Time Estimation** (Realistic time requirements, buffer time needed)
3. **Resource Requirements** (Tools, team members, external dependencies)
4. **Risk Factors** (Potential blockers, dependencies, external factors)
5. **Optimization Strategies** (How to complete more efficiently)
6. **Quality Assurance** (How to ensure high-quality delivery)
7. **Next Steps** (Immediate actions to take)

Include specific time estimates and actionable steps.`;

    return this.generateResponse(prompt, { tasks: [taskData] });
  }

  // Generate comprehensive meeting preparation guide
  async generateMeetingPrep(meetingData) {
    const prompt = `Analyze this meeting and provide comprehensive preparation guidance:

MEETING DATA:
- Title: ${meetingData.title}
- Date: ${meetingData.date}
- Time: ${meetingData.time}
- Duration: ${meetingData.duration || 'Not specified'}
- Participants: ${meetingData.participants ? meetingData.participants.join(', ') : 'Not specified'}
- Type: ${meetingData.type || 'General meeting'}
- Agenda: ${meetingData.agenda || 'No agenda provided'}

Provide detailed preparation guidance including:
1. **Pre-Meeting Preparation** (Materials to review, questions to prepare)
2. **Agenda Development** (Suggested topics, time allocation, objectives)
3. **Participant Analysis** (Stakeholder roles, expectations, preparation needed)
4. **Logistics Planning** (Technical setup, materials, follow-up planning)
5. **Success Metrics** (How to measure meeting effectiveness)
6. **Action Items Planning** (How to track and follow up on decisions)
7. **Contingency Planning** (What to do if things go off track)

Include specific time allocations and preparation checklists.`;

    return this.generateResponse(prompt, { meetings: { upcoming: [meetingData] } });
  }

  // Generate productivity optimization analysis
  async generateProductivityAnalysis(context) {
    const { tasks = [], projects = [], meetings = {}, members = [] } = context;
    
    const prompt = `Analyze the current work situation and provide comprehensive productivity optimization recommendations:

WORK CONTEXT:
- Tasks: ${tasks.length} total (${tasks.filter(t => t.status !== 'Completed').length} pending)
- Projects: ${projects.length} total (${projects.filter(p => p.status === 'In Progress').length} active)
- Meetings: ${meetings.upcoming ? meetings.upcoming.length : 0} upcoming
- Team: ${members.length} members

Provide detailed productivity analysis including:
1. **Time Management Optimization** (How to better allocate time, eliminate waste)
2. **Priority Matrix Analysis** (Urgent vs Important task categorization)
3. **Workflow Optimization** (Process improvements, automation opportunities)
4. **Team Collaboration Enhancement** (Communication, coordination improvements)
5. **Technology Utilization** (Tools and systems to leverage better)
6. **Stress Management** (How to maintain work-life balance)
7. **Performance Metrics** (How to track and improve productivity)
8. **Immediate Action Plan** (What to do today to improve productivity)

Include specific, actionable recommendations with time estimates.`;

    return this.generateResponse(prompt, context);
  }

  // Generate risk assessment and mitigation strategies
  async generateRiskAssessment(context) {
    const { tasks = [], projects = [], meetings = {}, members = [] } = context;
    
    const prompt = `Conduct a comprehensive risk assessment of the current work situation:

CURRENT STATE:
- Tasks: ${tasks.length} total, ${tasks.filter(t => t.status !== 'Completed').length} pending
- Projects: ${projects.length} total, ${projects.filter(p => p.status === 'In Progress').length} active
- Team: ${members.length} members
- Overdue items: ${tasks.filter(t => t.status !== 'Completed' && t.dueDate && new Date(t.dueDate) < new Date()).length}

Provide detailed risk analysis including:
1. **High-Risk Areas** (Tasks, projects, or processes at risk)
2. **Resource Constraints** (Team capacity, time limitations, skill gaps)
3. **Timeline Risks** (Deadlines that may be missed, cascading delays)
4. **Quality Risks** (Areas where quality might be compromised)
5. **Communication Risks** (Potential miscommunications, coordination issues)
6. **External Dependencies** (Risks from external factors, stakeholders)
7. **Mitigation Strategies** (Specific actions to reduce each risk)
8. **Contingency Plans** (What to do if risks materialize)
9. **Monitoring Plan** (How to track risk indicators)
10. **Escalation Procedures** (When and how to escalate issues)

Include probability and impact assessments for each risk.`;

    return this.generateResponse(prompt, context);
  }
}

// Create and export a singleton instance
const geminiAIService = new GeminiAIService();
export default geminiAIService; 