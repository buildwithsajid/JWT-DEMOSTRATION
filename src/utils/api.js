import axios from 'axios';

// Create Axios Instance
const api = axios.create({
    baseURL: 'http://localhost:5000/api', // Mock Base URL
});

// Add a request interceptor to attach JWT token to headers
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// --- MOCK BACKEND SIMULATION ---
// We use Axios request interceptor to intercept outgoing requests
// and return mock responses to simulate a real backend.

api.interceptors.request.use(async (config) => {
    const { url, method, data } = config;

    // Simulated Network Delay for realism
    await new Promise((resolve) => setTimeout(resolve, 800));

    // 1. MOCK LOGIN ENDPOINT
    if (url === '/auth/login' && method.toLowerCase() === 'post') {
        const { email, password } = JSON.parse(data);

        // Simulate Admin Login
        if (email === 'admin@admin.com' && password === 'admin123') {
            // Mock JWT Token structure: header.payload.signature
            // This token will decode to role: 'admin' using jwt-decode
            const mockAdminToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJhZG1pbkBhZG1pbi5jb20iLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3MTU0OTgwMDAsImV4cCI6MTc5OTk5ODAwMH0.mocksignature';

            return Promise.reject({
                response: {
                    status: 200,
                    data: { token: mockAdminToken, message: 'Login successful' }
                },
                isMock: true // custom flag to catch it below
            });
        }

        // Simulate User Login
        if (email === 'user@user.com' && password === 'user123') {
            const mockUserToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwiZW1haWwiOiJ1c2VyQHVzZXIuY29tIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3MTU0OTgwMDAsImV4cCI6MTc5OTk5ODAwMH0.mocksignature';
            return Promise.reject({
                response: {
                    status: 200,
                    data: { token: mockUserToken, message: 'Login successful' }
                },
                isMock: true
            });
        }

        // Invalid Credentials
        return Promise.reject({
            response: {
                status: 401,
                data: { message: 'Invalid credentials. Try admin@admin.com / admin123' }
            },
            isMock: true
        });
    }

    // 2. MOCK REGISTER ENDPOINT
    if (url === '/auth/register' && method.toLowerCase() === 'post') {
        const { email } = JSON.parse(data);
        // On register, auto-generate a 'user' token for them
        const mockUserToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6OTksImVtYWlsIjoidGVzdEB0ZXN0LmNvbSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzE1NDk4MDAwLCJleHAiOjE3OTk5OTgwMDB9.mocksignature';

        return Promise.reject({
            response: {
                status: 201,
                data: { token: mockUserToken, message: `Registered successfully as ${email}` }
            },
            isMock: true
        });
    }

    // 3. MOCK PROTECTED DATA ENDPOINT
    if (url === '/protected' && method.toLowerCase() === 'get') {
        const authHeader = config.headers['Authorization'];
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return Promise.reject({
                response: { status: 401, data: { message: 'Unauthorized. Token missing.' } },
                isMock: true
            });
        }

        // Return dummy sensitive data
        return Promise.reject({
            response: {
                status: 200,
                data: {
                    secretData: 'This is protected data from the mock server.',
                    recentActivity: ['Logged in', 'Viewed Dashboard', 'Updated Profile']
                }
            },
            isMock: true
        });
    }

    return config;
});

// Response interceptor to handle our simulated mock rejects
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // If it's our mock response, we resolve it successfully
        if (error.isMock && error.response.status >= 200 && error.response.status < 300) {
            return Promise.resolve(error.response);
        }
        // Otherwise, it's a real error (or mock error like 401)
        return Promise.reject(error);
    }
);

export default api;
