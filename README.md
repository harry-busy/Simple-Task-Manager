# Simple Task Manager REST API

A small Express.js server for managing a to-do list. Tasks are kept in a JavaScript array while the server is running.

## Requirements

- Node.js and npm

## Run the server

Open a terminal at the repository folder, then run:

```powershell
npm install
npm start
```

The server runs at `http://localhost:3000`. Keep the terminal open while using the API.

## API endpoints

| Method | URL | What it does |
| --- | --- | --- |
| GET | `/tasks` | Returns all tasks |
| POST | `/tasks` | Adds a task |
| DELETE | `/tasks/:id` | Deletes a task by its ID |

### View tasks

Open `http://localhost:3000/tasks` in a browser, or use PowerShell:

```powershell
Invoke-RestMethod -Uri http://localhost:3000/tasks
```

The list is empty when the server first starts.

### Add a task

Send a JSON body with a non-empty `title`. In PowerShell:

```powershell
Invoke-RestMethod -Method Post `
  -Uri http://localhost:3000/tasks `
  -ContentType "application/json" `
  -Body '{"title":"Read a book"}'
```

The server responds with the new task, including its ID and `completed` status.

### Delete a task

Replace `1` with the task's ID:

```powershell
Invoke-WebRequest -Method Delete -Uri http://localhost:3000/tasks/1
```

A successful delete returns status `204` with no response body. A blank title returns `400`, an invalid ID returns `400`, and an ID that does not exist returns `404`.

## Note about task storage

Tasks are stored in memory only. They are cleared whenever the server stops or restarts.
