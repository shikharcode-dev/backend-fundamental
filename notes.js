// ============================================
// DETAILED NOTES: API REQUEST FLOW & CORS
// ============================================

// TOPIC 1: HOW API REQUESTS FLOW FROM FRONTEND TO BACKEND (POST API)
// ====================================================================

// STEP 1: FRONTEND INITIATES REQUEST
// -----------------------------------
// The frontend (browser/client) sends an HTTP POST request to the backend server
// Example using fetch API:
// fetch('http://localhost:5000/api/users', {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({ name: 'John', email: 'john@example.com' })
// })

// STEP 2: REQUEST TRAVELS OVER NETWORK
// -------------------------------------
// The HTTP request travels through the internet/network to reach the backend server
// It includes: HTTP method (POST), headers, body data, and target URL

// STEP 3: BACKEND RECEIVES REQUEST
// ---------------------------------
// The backend server (Node.js/Express) receives the request at the specified endpoint
// Example backend route:
// app.post('/api/users', (req, res) => {
//   const userData = req.body;
//   // Process the data
// })

// STEP 4: BACKEND PROCESSES REQUEST
// ----------------------------------
// The server validates data, performs business logic, and interacts with database
// May include: authentication, validation, database operations (CRUD)

// STEP 5: BACKEND SENDS RESPONSE
// -------------------------------
// Server sends HTTP response back with status code and data
// Example: res.status(201).json({ success: true, data: newUser })

// STEP 6: FRONTEND RECEIVES RESPONSE
// -----------------------------------
// The frontend receives the response and updates the UI accordingly
// Example: .then(response => response.json()).then(data => console.log(data))


// TOPIC 2: CRUD OPERATIONS EXPLAINED
// ===================================

// CREATE (POST) - Add new data
// -----------------------------
// Frontend: POST request with data in body
// Backend: Receives data, validates, saves to database, returns created resource
// Example: Creating a new user, product, or post

// READ (GET) - Retrieve data
// --------------------------
// Frontend: GET request (no body needed)
// Backend: Fetches data from database, returns to frontend
// Example: Getting list of users or single user by ID

// UPDATE (PUT/PATCH) - Modify existing data
// ------------------------------------------
// Frontend: PUT/PATCH request with updated data and resource ID
// Backend: Finds resource by ID, updates fields, saves, returns updated resource
// Example: Updating user profile or product details

// DELETE (DELETE) - Remove data
// ------------------------------
// Frontend: DELETE request with resource ID
// Backend: Finds resource by ID, removes from database, returns success message
// Example: Deleting a user account or post


// TOPIC 3: CORS ERROR EXPLAINED
// ==============================

// WHAT IS CORS?
// -------------
// CORS = Cross-Origin Resource Sharing
// It's a security mechanism implemented by browsers to restrict web pages
// from making requests to a different domain than the one serving the web page

// WHY CORS ERROR OCCURS?
// ----------------------
// Browser blocks requests when:
// - Frontend runs on http://localhost:3000 (React/Vue/Angular)
// - Backend runs on http://localhost:5000 (Node.js/Express)
// - These are different origins (different ports = different origins)

// CORS ERROR MESSAGE EXAMPLE:
// ---------------------------
// "Access to fetch at 'http://localhost:5000/api/users' from origin 
// 'http://localhost:3000' has been blocked by CORS policy: 
// No 'Access-Control-Allow-Origin' header is present on the requested resource."

// HOW TO FIX CORS ERROR?
// ----------------------
// SOLUTION 1: Install and use CORS middleware in backend (Node.js/Express)
// npm install cors
// const cors = require('cors');
// app.use(cors()); // Allows all origins

// SOLUTION 2: Configure CORS for specific origin
// app.use(cors({
//   origin: 'http://localhost:3000', // Only allow this frontend
//   credentials: true // Allow cookies
// }));

// SOLUTION 3: Manual CORS headers
// app.use((req, res, next) => {
//   res.header('Access-Control-Allow-Origin', '*');
//   res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
//   res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
//   next();
// });

// SOLUTION 4: Use proxy in development (React)
// In package.json add: "proxy": "http://localhost:5000"


// COMPLETE EXAMPLE: POST REQUEST WITH CRUD
// =========================================

// FRONTEND CODE (React/JavaScript):
// ---------------------------------
// const createUser = async (userData) => {
//   try {
//     const response = await fetch('http://localhost:5000/api/users', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(userData)
//     });
//     
//     if (!response.ok) {
//       throw new Error('Failed to create user');
//     }
//     
//     const data = await response.json();
//     console.log('User created:', data);
//     return data;
//   } catch (error) {
//     console.error('Error:', error);
//   }
// };

// BACKEND CODE (Node.js/Express):
// -------------------------------
// const express = require('express');
// const cors = require('cors');
// const app = express();
// 
// // Middleware
// app.use(cors()); // Fix CORS error
// app.use(express.json()); // Parse JSON body
// 
// // CREATE - POST endpoint
// app.post('/api/users', (req, res) => {
//   const { name, email } = req.body;
//   
//   // Validation
//   if (!name || !email) {
//     return res.status(400).json({ error: 'Name and email required' });
//   }
//   
//   // Save to database (example)
//   const newUser = { id: Date.now(), name, email };
//   // db.users.push(newUser);
//   
//   res.status(201).json({ success: true, data: newUser });
// });
// 
// // READ - GET endpoint
// app.get('/api/users', (req, res) => {
//   // const users = db.users;
//   res.status(200).json({ success: true, data: users });
// });
// 
// // UPDATE - PUT endpoint
// app.put('/api/users/:id', (req, res) => {
//   const { id } = req.params;
//   const { name, email } = req.body;
//   
//   // Find and update user
//   // const user = db.users.find(u => u.id === parseInt(id));
//   // user.name = name;
//   // user.email = email;
//   
//   res.status(200).json({ success: true, data: user });
// });
// 
// // DELETE - DELETE endpoint
// app.delete('/api/users/:id', (req, res) => {
//   const { id } = req.params;
//   
//   // Delete user from database
//   // db.users = db.users.filter(u => u.id !== parseInt(id));
//   
//   res.status(200).json({ success: true, message: 'User deleted' });
// });
// 
// app.listen(5000, () => console.log('Server running on port 5000'));


// KEY POINTS TO REMEMBER:
// =======================
// 1. Frontend sends HTTP requests (GET, POST, PUT, DELETE) to backend
// 2. Backend processes requests and sends responses back
// 3. CORS errors occur when frontend and backend are on different origins
// 4. Fix CORS by using cors middleware in backend
// 5. CRUD operations map to HTTP methods: POST (Create), GET (Read), PUT/PATCH (Update), DELETE (Delete)
// 6. Always validate data on backend before processing
// 7. Use proper HTTP status codes (200, 201, 400, 404, 500)
// 8. Handle errors gracefully on both frontend and backend 
