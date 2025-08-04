// Mock authentication service for frontend-only demo
// This simulates a backend API without requiring a server

// Mock user data
const mockUsers = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'manager',
    teams: ['Engineering', 'Product'],
    github: 'johndoe',
    linkedin: 'johndoe',
    discord: 'johndoe#1234'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    role: 'member',
    teams: ['Design', 'Marketing'],
    github: 'janesmith',
    linkedin: 'janesmith',
    discord: 'janesmith#5678'
  }
];

// Simple token generation (not secure, just for demo)
const generateMockToken = (user) => {
  return btoa(JSON.stringify({ userId: user.id, email: user.email, timestamp: Date.now() }));
};

// Simulate API delay
const simulateApiCall = (data, delay = 1000) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay);
  });
};

export const authService = {
  // Register new user
  async register(userData) {
    try {
      // Check if user already exists
      const existingUser = mockUsers.find(user => user.email === userData.email);
      if (existingUser) {
        throw { message: 'User with this email already exists' };
      }

      // Create new user
      const newUser = {
        id: mockUsers.length + 1,
        ...userData,
        teams: [],
        github: userData.github || '',
        linkedin: userData.linkedin || '',
        discord: userData.discord || ''
      };

      mockUsers.push(newUser);

      const token = generateMockToken(newUser);
      const userResponse = { ...newUser };
      delete userResponse.password;

      await simulateApiCall({ token, user: userResponse });

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userResponse));

      return { token, user: userResponse };
    } catch (error) {
      throw error;
    }
  },

  // Login user
  async login(credentials) {
    try {
      const user = mockUsers.find(u => u.email === credentials.email);
      
      if (!user || user.password !== credentials.password) {
        throw { message: 'Invalid email or password' };
      }

      const token = generateMockToken(user);
      const userResponse = { ...user };
      delete userResponse.password;

      await simulateApiCall({ token, user: userResponse });

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userResponse));

      return { token, user: userResponse };
    } catch (error) {
      throw error;
    }
  },

  // Logout user
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Get current user from localStorage
  getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Check if user is authenticated
  isAuthenticated() {
    return !!localStorage.getItem('token');
  },

  // Get token
  getToken() {
    return localStorage.getItem('token');
  },
};

export default authService; 