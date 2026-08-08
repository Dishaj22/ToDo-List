# Todo List App

A full-stack Todo application built with Node.js, Express, MongoDB, and a polished frontend UI.

## Features

- Add new tasks
- View all tasks
- Update task details and completion status
- Delete tasks
- Persistent storage with MongoDB
- Responsive and modern UI

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB + Mongoose

## Local Setup

1. Install dependencies
   ```bash
   npm install
   ```

2. Start the app
   ```bash
   npm start
   ```

3. Open in browser
   ```bash
   http://localhost:3001
   ```

## Deployment on Vercel

This project is structured so it can be adapted for Vercel hosting.

### Recommended approach

- Use Vercel for the project root
- Set environment variables in Vercel dashboard
- Use a MongoDB URI in `MONGO_URI`
- Ensure the app is deployed with Node.js support

### Example environment variable

```bash
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/todolist
PORT=3001
```

## GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```
