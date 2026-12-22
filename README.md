# Personal Portfolio Management System (Express.js)

**Student:** Maxim Batyushkin  
**Group:** SE-2510  

---

## Objective

Develop a backend REST API using Node.js and Express.js for managing personal portfolio profiles. The project demonstrates MVC architecture, modular routing (`express.Router()`), custom validation middleware, and centralized error handling, tested through Postman.

---

## Project Setup

1. Initialize the Node.js project and install Express:
   ```bash
   npm init -y
   npm install express
   ```
2. Start the server:
   ```bash
   node app.js
   ```
3. The server runs on `http://localhost:3000`.

---

## Project Structure (MVC)

```text
AS2_WEB/
├── controllers/
│   └── profileController.js   # Request handling and HTTP responses
├── middleware/
│   └── validateProfile.js     # Required fields validation (400 Bad Request)
├── models/
│   └── profileModel.js        # In-memory data storage and CRUD helpers
├── routes/
│   └── profileRoutes.js       # Modular Express router for /api/profiles
├── screens/                   # Postman test screenshots
├── .gitignore
├── app.js                     # Express app, middleware, 404 & error handler
└── package.json
```

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/profiles` | Retrieve all profiles |
| `GET` | `/api/profiles/:id` | Retrieve a specific profile by ID |
| `POST` | `/api/profiles` | Create a new profile |
| `PUT` | `/api/profiles/:id` | Update an existing profile |
| `DELETE` | `/api/profiles/:id` | Delete a profile |

---

## Implementation Steps & Postman Testing

### Step 1: Retrieve All Profiles (`GET /api/profiles`)
Implemented the `getAllProfiles` controller and `getAll` model method to return all stored profiles with status `200 OK`.

![GET All Profiles](screens/get%20api%20profiles.png)

### Step 2: Retrieve a Specific Profile (`GET /api/profiles/:id`)
Implemented `getProfileById` to find a profile by its ID and return it with status `200 OK`.

![GET Profile by ID](screens/get%20api%20profiles%201.png)

### Step 3: Create a New Profile (`POST /api/profiles`)
Implemented `createProfile` with `validateProfile` middleware. Valid requests create a new profile and return `201 Created`.

![POST Create Profile](screens/post%20api%20profiles%20succeed.png)

### Step 4: Validation Error Handling (`400 Bad Request`)
Tested `POST /api/profiles` with missing required fields. The `validateProfile` middleware intercepts the request and returns `400 Bad Request` with a clear JSON error.

![POST Validation Error](screens/post%20api%20profiles%20not%20succeed.png)

### Step 5: Update an Existing Profile (`PUT /api/profiles/:id`)
Implemented `updateProfile` with `validateProfile` middleware to update an existing profile and return `200 OK`.

![PUT Update Profile](screens/put%20succeed.png)

### Step 6: Delete a Profile (`DELETE /api/profiles/:id`)
Implemented `deleteProfile` to remove a profile by ID and return `200 OK` with a confirmation message.

![DELETE Profile](screens/delete%20succeed.png)

### Step 7: Nonexistent Resource (`404 Not Found`)
Tested `GET /api/profiles/:id` with a nonexistent ID. The controller returns `404 Not Found` with a JSON error response.

![GET Nonexistent ID](screens/get%20random%20id%20not%20succeed.png)

### Step 8: Unknown Route Handling (`404 Not Found`)
Configured a fallback middleware in `app.js` to catch all undefined routes and return `404 Not Found`.

![GET Unknown Route](screens/get%20random%20route.png)

---

## Summary & Reflection

During this assignment, I built a RESTful backend API using Node.js and Express.js following the MVC pattern. Separating data management (`models/`), request logic (`controllers/`), routing (`routes/`), and validation (`middleware/`) made the codebase clean and easy to maintain. I also implemented centralized error handling in `app.js` and verified all valid and invalid scenarios in Postman.
