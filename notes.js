// ============================================
// CRUD APPLICATION - BACKEND ROUTES EXPLANATION
// ============================================

// WHAT IS CRUD?
// CRUD stands for Create, Read, Update, Delete - the four basic operations for managing data
// - CREATE: Add new data to the database
// - READ: Retrieve/fetch data from the database
// - UPDATE: Modify existing data in the database
// - DELETE: Remove data from the database

// ============================================
// BACKEND ROUTES STRUCTURE
// ============================================

// Example: User Management CRUD Operations

// 1. CREATE - POST Request
// Route: POST /api/users
// Purpose: Create a new user in the database
// Example:
// router.post('/users', async (req, res) => {
//   try {
//     const newUser = new User({
//       name: req.body.name,
//       email: req.body.email,
//       password: req.body.password
//     });
//     const savedUser = await newUser.save();
//     res.status(201).json(savedUser);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// 2. READ - GET Request
// Route: GET /api/users (Get all users)
// Route: GET /api/users/:id (Get single user by ID)
// Purpose: Retrieve user data from the database
// Example:
// // Get all users
// router.get('/users', async (req, res) => {
//   try {
//     const users = await User.find();
//     res.status(200).json(users);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });
//
// // Get single user by ID
// router.get('/users/:id', async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id);
//     if (!user) return res.status(404).json({ message: 'User not found' });
//     res.status(200).json(user);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// 3. UPDATE - PUT/PATCH Request
// Route: PUT /api/users/:id
// Purpose: Update existing user data in the database
// Example:
// router.put('/users/:id', async (req, res) => {
//   try {
//     const updatedUser = await User.findByIdAndUpdate(
//       req.params.id,
//       {
//         name: req.body.name,
//         email: req.body.email,
//         password: req.body.password
//       },
//       { new: true } // Returns the updated document
//     );
//     if (!updatedUser) return res.status(404).json({ message: 'User not found' });
//     res.status(200).json(updatedUser);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// 4. DELETE - DELETE Request
// Route: DELETE /api/users/:id
// Purpose: Remove user data from the database
// Example:
// router.delete('/users/:id', async (req, res) => {
//   try {
//     const deletedUser = await User.findByIdAndDelete(req.params.id);
//     if (!deletedUser) return res.status(404).json({ message: 'User not found' });
//     res.status(200).json({ message: 'User deleted successfully' });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// ============================================
// .ENV FILE - ENVIRONMENT VARIABLES
// ============================================

// WHAT IS .ENV FILE?
// - A file that stores sensitive configuration data and environment variables
// - Keeps sensitive information like database credentials, API keys, and passwords secure
// - Should NEVER be committed to version control (add to .gitignore)

// WHY USE .ENV FOR MONGOOSE/MONGODB?
// - Protects your MongoDB connection string (contains username, password, database name)
// - Prevents exposing sensitive credentials in your source code
// - Allows different configurations for development, testing, and production environments
// - Makes it easy to change credentials without modifying code

// HOW TO USE .ENV FILE:

// Step 1: Install dotenv package
// npm install dotenv

// Step 2: Create .env file in root directory
// Example .env file content:
// MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/databasename
// PORT=5000
// JWT_SECRET=your_secret_key_here

// Step 3: Load environment variables in your main file (server.js or app.js)
// require('dotenv').config();

// Step 4: Access environment variables in your code
// const mongoose = require('mongoose');
// mongoose.connect(process.env.MONGO_URI, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true
// })
// .then(() => console.log('MongoDB connected successfully'))
// .catch((err) => console.log('MongoDB connection error:', err));

// Step 5: Add .env to .gitignore
// Create or edit .gitignore file and add:
// .env
// node_modules/

// SECURITY BENEFITS OF .ENV:
// 1. Credentials are not visible in source code
// 2. Different team members can use their own credentials
// 3. Easy to rotate/change credentials without code changes
// 4. Prevents accidental exposure on GitHub or other repositories
// 5. Separates configuration from code (best practice)

// EXAMPLE COMPLETE SETUP:
// // server.js
// require('dotenv').config();
// const express = require('express');
// const mongoose = require('mongoose');
//
// const app = express();
// app.use(express.json());
//
// // Connect to MongoDB using environment variable
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log('Database connected'))
//   .catch(err => console.log(err));
//
// // Import routes
// const userRoutes = require('./routes/userRoutes');
// app.use('/api', userRoutes);
//
// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
