/*
CLIENT - SERVER - DATABASE ARCHITECTURE
=======================================

1. Client
	 The client is the user interface, for example a browser, mobile app, or
	 Postman. It sends an HTTP request to the server and displays the response.

2. Server
	 The server contains the backend rules. It receives a request, validates the
	 data, performs the required operation, and sends an HTTP response.
	 Express.js is commonly used to create this server in Node.js.

3. Database
	 The database stores data permanently. MongoDB stores documents in
	 collections. In this example, the `notes` collection stores note documents.

REQUEST FLOW
------------
Client/Postman
			|  POST /notes { title, description }
			v
Express route/controller
			|  Note.create(data)
			v
Mongoose model
			|  validates data and talks to MongoDB
			v
MongoDB
			|  saved document
			v
Server returns JSON response to the client


MONGOOSE
========
Mongoose is an ODM (Object Document Mapper) for MongoDB and Node.js. It helps
us connect to MongoDB, define the shape of documents, validate input, and use
JavaScript methods such as Note.find() and Note.create().

SETUP
-----
Run these commands in the project folder:

	npm init -y
	npm install express mongoose

Create a MongoDB database locally or create a MongoDB Atlas cluster. A typical
connection string is:

	mongodb://127.0.0.1:27017/notes_db

Never publish a real database username or password. Store the connection string
in an environment variable, for example MONGO_URI.


SCHEMA AND MODEL
===============
Schema:
	A schema describes the fields, data types, and rules for a MongoDB document.

Model:
	A model is created from a schema. It gives us methods to read and write the
	corresponding MongoDB collection.

Example Note schema:

	const noteSchema = new mongoose.Schema({
		title: {
			type: String,
			required: true,
			trim: true,
		},
		description: {
			type: String,
			required: true,
			trim: true,
		},
	}, { timestamps: true });

	const Note = mongoose.model('Note', noteSchema);

Meaning:
	- `title` must be a String and cannot be missing.
	- `description` must be a String and cannot be missing.
	- `trim: true` removes extra spaces at the beginning and end.
	- `timestamps: true` automatically adds `createdAt` and `updatedAt`.
	- Mongoose normally creates a MongoDB collection named `notes`.
	- MongoDB also gives each document an `_id` automatically.

The schema is not the same as a SQL table definition. MongoDB is document-based,
but the schema still provides useful validation and consistency in the app.


COMPLETE SERVER EXAMPLE
=======================
Put this code in `server.js`:

	const express = require('express');
	const mongoose = require('mongoose');

	const app = express();
	app.use(express.json());

	const noteSchema = new mongoose.Schema({
		title: { type: String, required: true, trim: true },
		description: { type: String, required: true, trim: true },
	}, { timestamps: true });

	const Note = mongoose.model('Note', noteSchema);

	app.get('/notes', async (req, res) => {
		const notes = await Note.find().sort({ createdAt: -1 });
		res.json(notes);
	});

	app.post('/notes', async (req, res) => {
		try {
			const note = await Note.create({
				title: req.body.title,
				description: req.body.description,
			});
			res.status(201).json(note);
		} catch (error) {
			res.status(400).json({ message: error.message });
		}
	});

	async function startServer() {
		await mongoose.connect(process.env.MONGO_URI ||
			'mongodb://127.0.0.1:27017/notes_db');
		app.listen(3000, () => {
			console.log('Server running at http://localhost:3000');
		});
	}

	startServer().catch((error) => {
		console.error('Startup failed:', error.message);
	});

HOW THIS CODE WORKS
-------------------
	- `express.json()` converts incoming JSON into `req.body`.
	- `mongoose.connect()` opens the connection to MongoDB.
	- `POST /notes` reads title and description from the request body.
	- `Note.create()` validates the fields and saves a document.
	- `GET /notes` reads all saved notes from MongoDB.
	- `201` means a resource was created; `400` means invalid input.
	- `async/await` waits for database operations to finish.


POSTMAN: CREATE A NOTE
======================
1. Start MongoDB, then start the server:

		 node server.js

2. Open Postman and create a new request.
3. Select method `POST`.
4. Enter URL: `http://localhost:3000/notes`.
5. Open Body -> raw -> choose `JSON`.
6. Enter:

		 {
			 "title": "Learn Mongoose",
			 "description": "Mongoose connects Node.js to MongoDB."
		 }

7. Press Send. A successful response has status `201` and looks like:

		 {
			 "_id": "generated-by-mongodb",
			 "title": "Learn Mongoose",
			 "description": "Mongoose connects Node.js to MongoDB.",
			 "createdAt": "generated-by-mongoose",
			 "updatedAt": "generated-by-mongoose"
		 }


POSTMAN: READ ALL NOTES
=======================
1. Select method `GET`.
2. Enter `http://localhost:3000/notes`.
3. Press Send.
4. The response is an array containing the notes saved in MongoDB.

Example response:

	[
		{
			"_id": "...",
			"title": "Learn Mongoose",
			"description": "Mongoose connects Node.js to MongoDB."
		}
	]


COMMON PROBLEMS
===============
	- `ECONNREFUSED`: MongoDB is not running, or the URI/port is incorrect.
	- `req.body` is undefined: add `app.use(express.json())` before the routes.
	- Validation error: title or description is missing, empty, or the wrong type.
	- Atlas connection failure: check network access and database credentials.
	- Start the database connection before accepting requests.
*/
