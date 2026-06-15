MERN Todo App

A full-stack Todo Management application built using the MERN stack (MongoDB, Express, React, Node.js). This project demonstrates basic CRUD operations with a clean and responsive user interface.

Features
Add new todos (Create)
View all todos (Read)
Update existing todos (Update)
Delete todos (Delete)
Real-time UI updates
Simple and responsive design
Tech Stack

Frontend: React.js, HTML, CSS, Bootstrap
Backend: Node.js, Express.js
Database: MongoDB (Mongoose)

Project Structure

MERN-Todo-App/

backend/
models/
routes/
controllers/
config/
server.js
frontend/
src/
components/
App.js
Installation

Clone the repository from GitHub

Then install backend dependencies:

Go to backend folder
Run npm install
Create .env file with PORT and MONGO_URI
Run backend server using npm start

Then install frontend dependencies:

Go to frontend folder
Run npm install
Start frontend using npm start
API Endpoints

GET /todos → Get all todos
POST /todos → Create a new todo
PUT /todos/:id → Update a todo
DELETE /todos/:id → Delete a todo

Future Improvements
Add user authentication
Mark todo as completed
Add filters (completed / pending)
Dark mode support
Better UI animations
Author

Your Name
GitHub: your-github-link
LinkedIn: your-linkedin-link

Note

This project is built for learning full-stack development and understanding CRUD operations using the MERN stack.