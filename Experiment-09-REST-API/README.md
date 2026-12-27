# Experiment 09: Student REST API

Student CRUD API using Node.js, Express, MongoDB and Mongoose.

## Run
1. Install Node.js and start MongoDB.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Run `node server.js`.

## Endpoints
| Method | URL | Purpose |
|---|---|---|
| POST | /students | Add a student |
| GET | /students | List students |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Testing
Use Postman or Invoke-RestMethod on http://localhost:3000.