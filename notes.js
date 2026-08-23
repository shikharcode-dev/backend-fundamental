// ==================== DATABASE FUNDAMENTALS ====================

// WHAT IS A DATABASE?
// - A database is an organized collection of structured data stored electronically
// - It allows you to store, retrieve, update, and delete data efficiently
// - Think of it like a digital filing cabinet where you organize information systematically

// HOW DATABASE RELATES TO BACKEND:
// - Backend is the server-side of an application that users don't see
// - Database stores all the application data (users, posts, products, etc.)
// - Backend acts as a bridge between the frontend (what users see) and the database
// - Backend receives requests from frontend, processes them, and interacts with database
// - Flow: Frontend → Backend → Database → Backend → Frontend

// ==================== MONGODB OVERVIEW ====================

// WHAT IS MONGODB?
// - MongoDB is a NoSQL (Not Only SQL) database
// - It stores data in flexible, JSON-like documents called BSON (Binary JSON)
// - Unlike traditional SQL databases (tables with rows), MongoDB uses collections and documents
// - It's schema-less, meaning documents in the same collection can have different fields

// EXAMPLE OF MONGODB DOCUMENT:
// {
//   "_id": "507f1f77bcf86cd799439011",
//   "name": "John Doe",
//   "email": "john@example.com",
//   "age": 25
// }

// KEY MONGODB CONCEPTS:
// - Database: Container for collections (like a folder)
// - Collection: Group of documents (like a table in SQL)
// - Document: Individual record (like a row in SQL)
// - Field: Key-value pair in a document (like a column in SQL)

// ==================== MONGODB ATLAS ====================

// WHAT IS MONGODB ATLAS?
// - MongoDB Atlas is a cloud-based database service (Database as a Service - DBaaS)
// - It's the cloud version of MongoDB hosted on AWS, Azure, or Google Cloud
// - You don't need to install MongoDB on your computer
// - Atlas provides automatic backups, scaling, and security
// - Free tier available for learning and small projects

// MONGODB LOCAL vs ATLAS:
// - Local MongoDB: Installed on your computer, good for development
// - MongoDB Atlas: Cloud-hosted, good for production and team collaboration

// ==================== CONNECTING TO MONGODB ATLAS - STEP BY STEP ====================

// STEP 1: CREATE MONGODB ATLAS ACCOUNT
// - Go to https://www.mongodb.com/cloud/atlas
// - Click "Try Free" and sign up with email
// - Verify your email address

// STEP 2: CREATE A CLUSTER
// - After login, click "Build a Database"
// - Choose FREE tier (M0 Sandbox)
// - Select a cloud provider (AWS recommended)
// - Choose a region closest to you
// - Click "Create Cluster" (takes 3-5 minutes)

// STEP 3: CREATE DATABASE USER
// - Go to "Database Access" in left sidebar
// - Click "Add New Database User"
// - Choose "Password" authentication
// - Create username and password (SAVE THESE!)
// - Set privileges to "Read and write to any database"
// - Click "Add User"

// STEP 4: WHITELIST IP ADDRESS
// - Go to "Network Access" in left sidebar
// - Click "Add IP Address"
// - Click "Allow Access from Anywhere" (0.0.0.0/0) for development
// - Click "Confirm"
// - Note: For production, use specific IP addresses

// STEP 5: GET CONNECTION STRING
// - Go to "Database" in left sidebar
// - Click "Connect" on your cluster
// - Choose "Connect your application"
// - Select "Node.js" as driver and latest version
// - Copy the connection string (looks like):
//   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority

// ==================== SETTING UP PROJECT IN VS CODE ====================

// STEP 1: CREATE PROJECT FOLDER
// - Open VS Code
// - Create a new folder (e.g., "mongodb-demo")
// - Open terminal in VS Code (Ctrl + ` or View → Terminal)

// STEP 2: INITIALIZE NODE.JS PROJECT
// Run in terminal:
// npm init -y
// This creates package.json file

// STEP 3: INSTALL REQUIRED PACKAGES
// Run in terminal:
// npm install express mongoose dotenv
// - express: Web framework for Node.js
// - mongoose: MongoDB object modeling tool
// - dotenv: Loads environment variables from .env file

// STEP 4: CREATE PROJECT STRUCTURE
// Create these files in your project:
// - server.js (main application file)
// - .env (environment variables - connection string)
// - .gitignore (to ignore node_modules and .env)

// STEP 5: CREATE .env FILE
// Create .env file and add:
// MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/myDatabase?retryWrites=true&w=majority
// Replace username, password, and database name

// STEP 6: CREATE .gitignore FILE
// Add these lines to .gitignore:
// node_modules/
// .env

// ==================== WHAT IS MONGOOSE? ====================

// MONGOOSE OVERVIEW:
// - Mongoose is an ODM (Object Data Modeling) library for MongoDB and Node.js
// - It provides a schema-based solution to model your application data
// - Acts as a bridge between Express.js and MongoDB
// - Makes it easier to work with MongoDB by providing:
//   * Schema validation
//   * Type casting
//   * Query building
//   * Business logic hooks (middleware)

// WHY USE MONGOOSE?
// - Provides structure to MongoDB's flexible schema
// - Built-in validation and type casting
// - Easier to write and maintain code
// - Supports relationships between data
// - Provides middleware for pre/post operations

// ==================== CONNECTING EXPRESS TO MONGODB USING MONGOOSE ====================

// COMPLETE EXAMPLE CODE FOR server.js:

// Import required packages
// const express = require('express');
// const mongoose = require('mongoose');
// require('dotenv').config();

// Initialize Express app
// const app = express();
// const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
// app.use(express.json());

// Connect to MongoDB using Mongoose
// mongoose.connect(process.env.MONGODB_URI)
//   .then(() => console.log('✅ Connected to MongoDB Atlas'))
//   .catch((error) => console.error('❌ MongoDB connection error:', error));

// Create a Schema (blueprint for data structure)
// const userSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: true,
//     trim: true
//   },
//   email: {
//     type: String,
//     required: true,
//     unique: true,
//     lowercase: true
//   },
//   age: {
//     type: Number,
//     min: 0
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now
//   }
// });

// Create a Model (interface to interact with database)
// const User = mongoose.model('User', userSchema);

// API ROUTES

// CREATE - Add new user
// app.post('/api/users', async (req, res) => {
//   try {
//     const newUser = new User(req.body);
//     const savedUser = await newUser.save();
//     res.status(201).json(savedUser);
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// });

// READ - Get all users
// app.get('/api/users', async (req, res) => {
//   try {
//     const users = await User.find();
//     res.status(200).json(users);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// READ - Get single user by ID
// app.get('/api/users/:id', async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id);
//     if (!user) return res.status(404).json({ error: 'User not found' });
//     res.status(200).json(user);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// UPDATE - Update user by ID
// app.put('/api/users/:id', async (req, res) => {
//   try {
//     const updatedUser = await User.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true, runValidators: true }
//     );
//     if (!updatedUser) return res.status(404).json({ error: 'User not found' });
//     res.status(200).json(updatedUser);
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// });

// DELETE - Delete user by ID
// app.delete('/api/users/:id', async (req, res) => {
//   try {
//     const deletedUser = await User.findByIdAndDelete(req.params.id);
//     if (!deletedUser) return res.status(404).json({ error: 'User not found' });
//     res.status(200).json({ message: 'User deleted successfully' });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// Start server
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on http://localhost:${PORT}`);
// });

// ==================== HOW TO RUN THE PROJECT ====================

// STEP 1: Make sure all files are saved
// STEP 2: Open terminal in VS Code
// STEP 3: Run: node server.js
// STEP 4: You should see:
//   ✅ Connected to MongoDB Atlas
//   🚀 Server running on http://localhost:3000

// ==================== TESTING THE API ====================

// You can test using:
// 1. Postman (recommended for beginners)
// 2. Thunder Client (VS Code extension)
// 3. curl commands in terminal

// EXAMPLE REQUESTS:

// CREATE USER (POST):
// URL: http://localhost:3000/api/users
// Method: POST
// Body (JSON):
// {
//   "name": "John Doe",
//   "email": "john@example.com",
//   "age": 25
// }

// GET ALL USERS (GET):
// URL: http://localhost:3000/api/users
// Method: GET

// GET SINGLE USER (GET):
// URL: http://localhost:3000/api/users/[user_id]
// Method: GET

// UPDATE USER (PUT):
// URL: http://localhost:3000/api/users/[user_id]
// Method: PUT
// Body (JSON):
// {
//   "age": 26
// }

// DELETE USER (DELETE):
// URL: http://localhost:3000/api/users/[user_id]
// Method: DELETE

// ==================== HOW MONGOOSE CONNECTS MONGODB TO EXPRESS ====================

// THE FLOW:
// 1. Express receives HTTP request from client
// 2. Express route handler is triggered
// 3. Mongoose model methods are called (find, save, update, delete)
// 4. Mongoose translates JavaScript code to MongoDB queries
// 5. MongoDB executes the query and returns data
// 6. Mongoose converts MongoDB data to JavaScript objects
// 7. Express sends response back to client

// MONGOOSE BENEFITS IN THIS FLOW:
// - Schema validation before saving to database
// - Automatic type casting (converts strings to numbers, etc.)
// - Built-in methods for CRUD operations
// - Middleware for pre/post operations
// - Error handling and validation messages

// ==================== COMMON MONGOOSE METHODS ====================

// Model.create() - Create and save document
// Model.find() - Find all documents
// Model.findById() - Find document by ID
// Model.findOne() - Find single document by condition
// Model.findByIdAndUpdate() - Find and update by ID
// Model.findByIdAndDelete() - Find and delete by ID
// Model.updateMany() - Update multiple documents
// Model.deleteMany() - Delete multiple documents
// document.save() - Save document instance

// ==================== IMPORTANT NOTES ====================

// - Always use environment variables for sensitive data (connection strings, passwords)
// - Never commit .env file to Git
// - Use try-catch blocks for error handling
// - Validate data before saving to database
// - Use async/await for cleaner asynchronous code
// - Close database connection when application shuts down
// - Use indexes for frequently queried fields
// - For production, use specific IP whitelisting, not 0.0.0.0/0

// ==================== TROUBLESHOOTING TIPS ====================

// CONNECTION ERRORS:
// - Check if MongoDB Atlas cluster is running
// - Verify username and password in connection string
// - Ensure IP address is whitelisted
// - Check if .env file is loaded correctly

// VALIDATION ERRORS:
// - Check schema requirements (required fields)
// - Verify data types match schema
// - Look at error messages for specific field issues

// GENERAL TIPS:
// - Read error messages carefully
// - Check MongoDB Atlas dashboard for cluster status
// - Use console.log() to debug
// - Test connection string in MongoDB Compass first
