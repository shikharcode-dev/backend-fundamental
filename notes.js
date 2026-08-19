// ==================== EXPRESS.JS - DETAILED NOTES

// 1. WHAT IS EXPRESS.JS?
// Express.js is a minimal and flexible Node.js web application framework
// It provides a robust set of features for web and mobile applications
// Express is built on top of Node.js and simplifies server creation
// It is the most popular Node.js framework used for building REST APIs

// 2. WHY DO WE NEED EXPRESS.JS?
// - Simplifies routing and handling HTTP requests/responses
// - Reduces boilerplate code compared to raw Node.js
// - Provides middleware support for request processing
// - Easy integration with databases and template engines
// - Large community support and extensive documentation
// - Makes API development faster and more organized

// 3. HOW TO USE EXPRESS.JS - STEP BY STEP

// STEP 1: Install Node.js (prerequisite)
// Download and install Node.js from nodejs.org

// STEP 2: Initialize a new Node.js project
// Open terminal and run: npm init -y
// This creates a package.json file

// STEP 3: Install Express
// Run in terminal: npm install express

// STEP 4: Create a server file (e.g., server.js or app.js)
// Import express and create an app instance

// STEP 5: Define routes and start the server
// Use app.listen() to start listening on a specific port

// 4. CREATING YOUR FIRST EXPRESS SERVER WITH MULTIPLE APIs

// Basic server structure:
// const express = require('express');
// const app = express();
// const PORT = 3000;

// Middleware to parse JSON data
// app.use(express.json());

// Multiple API endpoints:
// app.get('/api/users', (req, res) => { /* Get all users */ });
// app.post('/api/users', (req, res) => { /* Create new user */ });
// app.get('/api/products', (req, res) => { /* Get all products */ });
// app.delete('/api/users/:id', (req, res) => { /* Delete user */ });

// Start server:
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// 5. PROTOCOLS - DETAILED EXPLANATION

// WHAT IS A PROTOCOL?
// A protocol is a set of rules that defines how data is transmitted over a network
// It ensures proper communication between client and server

// TYPES OF PROTOCOLS:

// A) HTTP (HyperText Transfer Protocol)
//    - Most common protocol for web communication
//    - Stateless protocol (doesn't remember previous requests)
//    - Uses port 80 by default
//    - Data is sent in plain text (not secure)

// B) HTTPS (HTTP Secure)
//    - Secure version of HTTP
//    - Uses SSL/TLS encryption
//    - Uses port 443 by default
//    - Protects data from eavesdropping and tampering

// C) FTP (File Transfer Protocol)
//    - Used for transferring files between client and server
//    - Uses ports 20 and 21

// D) WebSocket
//    - Enables real-time, two-way communication
//    - Used for chat applications, live updates

// 6. REST API - DETAILED EXPLANATION

// WHAT IS REST API?
// REST (Representational State Transfer) is an architectural style for designing APIs
// RESTful APIs use HTTP methods to perform CRUD operations
// CRUD = Create, Read, Update, Delete

// REST API PRINCIPLES:
// - Stateless: Each request is independent
// - Client-Server Architecture: Separation of concerns
// - Uniform Interface: Consistent way to interact with resources
// - Resource-Based: Everything is a resource (users, products, etc.)

// HTTP METHODS IN REST API:

// GET - Retrieve data from server
//       Example: GET /api/users (get all users)
//                GET /api/users/1 (get user with id 1)

// POST - Create new data on server
//        Example: POST /api/users (create new user)
//        Requires data in request body

// PUT - Update existing data (complete update)
//       Example: PUT /api/users/1 (update entire user object)

// PATCH - Partial update of existing data
//         Example: PATCH /api/users/1 (update specific fields)

// DELETE - Remove data from server
//          Example: DELETE /api/users/1 (delete user with id 1)

// 7. CREATING REST API ENDPOINTS - BASIC EXAMPLES

// GET endpoint example:
// app.get('/api/users', (req, res) => {
//     const users = [{ id: 1, name: 'John' }, { id: 2, name: 'Jane' }];
//     res.status(200).json(users);
// });

// POST endpoint example:
// app.post('/api/users', (req, res) => {
//     const newUser = req.body; // Data from client
//     // Save to database logic here
//     res.status(201).json({ message: 'User created', user: newUser });
// });

// PUT endpoint example:
// app.put('/api/users/:id', (req, res) => {
//     const userId = req.params.id;
//     const updatedData = req.body;
//     res.status(200).json({ message: `User ${userId} updated` });
// });

// DELETE endpoint example:
// app.delete('/api/users/:id', (req, res) => {
//     const userId = req.params.id;
//     res.status(200).json({ message: `User ${userId} deleted` });
// });

// 8. REQUEST AND RESPONSE - DETAILED EXPLANATION

// REQUEST OBJECT (req):
// Contains all information about the incoming HTTP request

// req.body - Contains data sent in POST/PUT requests (requires express.json() middleware)
// req.params - Contains route parameters (e.g., /users/:id)
// req.query - Contains query string parameters (e.g., /users?age=25)
// req.headers - Contains HTTP headers
// req.method - HTTP method used (GET, POST, etc.)
// req.url - The requested URL

// RESPONSE OBJECT (res):
// Used to send data back to the client

// res.send() - Sends response (auto-detects content type)
// res.json() - Sends JSON response
// res.status() - Sets HTTP status code
// res.sendFile() - Sends a file
// res.redirect() - Redirects to another URL

// 9. USING POSTMAN - DETAILED GUIDE

// WHAT IS POSTMAN?
// Postman is a tool for testing APIs
// It allows you to send HTTP requests without writing frontend code

// HOW TO TEST APIs WITH POSTMAN:

// STEP 1: Download and install Postman from postman.com

// STEP 2: Create a new request
//         - Click "New" → "HTTP Request"

// STEP 3: Select HTTP method (GET, POST, PUT, DELETE)

// STEP 4: Enter the URL
//         Example: http://localhost:3000/api/users

// STEP 5: For POST/PUT requests:
//         - Go to "Body" tab
//         - Select "raw" and "JSON" format
//         - Enter JSON data:
//         {
//             "name": "John Doe",
//             "email": "john@example.com"
//         }

// STEP 6: Click "Send" button

// STEP 7: View response in the bottom panel

// 10. SENDING MESSAGES FROM POSTMAN TO VS CODE TERMINAL

// To see messages in VS Code terminal, use console.log() in your Express routes:

// Example:
// app.post('/api/message', (req, res) => {
//     const message = req.body.message;
//     console.log('Message received from Postman:', message);
//     res.json({ status: 'Message received', data: message });
// });

// When you send a POST request from Postman with:
// {
//     "message": "Hello from Postman!"
// }

// You will see in VS Code terminal:
// "Message received from Postman: Hello from Postman!"

// COMPLETE EXAMPLE SERVER CODE:

// const express = require('express');
// const app = express();
// const PORT = 3000;

// app.use(express.json());

// app.get('/api/test', (req, res) => {
//     console.log('GET request received');
//     res.json({ message: 'GET request successful' });
// });

// app.post('/api/test', (req, res) => {
//     console.log('POST request received:', req.body);
//     res.json({ message: 'POST request successful', data: req.body });
// });

// app.listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}`);
// });

// ==================== END OF NOTES ====================
