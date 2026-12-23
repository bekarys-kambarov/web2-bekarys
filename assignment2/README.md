# Personal Portfolio Management System — Express.js

> **Bekarys Kambarov SE-2514 ** 

## Objective

A backend application built with Node.js and Express.js for managing personal
portfolio information, following an MVC (Model–View–Controller) architecture
with modular routing, controllers, models, middleware, and centralized error
handling. No frontend is included — all functionality is exposed through HTTP
endpoints and tested with Postman.

## Project Structure

```
portfolio-management-system/
├── app.js                       # App entry point: middleware, routes, error handler
├── package.json
├── models/
│   └── profileModel.js          # In-memory data storage + CRUD data operations
├── controllers/
│   └── profileController.js     # Request/response logic, calls the model
├── routes/
│   └── profileRoutes.js         # express.Router() endpoint definitions
├── middleware/
│   ├── validateProfile.js       # Validates required fields on POST/PUT
│   ├── logger.js                # Logs method + path for every request
│   └── errorHandler.js          # Centralized error-handling middleware
├── utils/
│   └── AppError.js              # Custom error class carrying an HTTP status code
└── postman_collection.json      # Import into Postman to test every endpoint
```

Routing, business/validation logic, and data storage are kept in separate
files — `app.js` only wires everything together; it contains no
application logic itself.

## Step 1: Project Setup

```bash
npm init -y
npm install express
```


## Step 2: Running the Server

```bash
npm start
```

The server listens on `http://localhost:3000`. You should see:

```
Server running at http://localhost:3000
```
<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/d2a4e729-4aef-492f-b1d5-f5a7d35aa2e6" />


## Step 3: MVC Architecture

- **Model** (`models/profileModel.js`) — stores profiles in a JavaScript
  array and exposes `getAllProfiles`, `getProfileById`, `createProfile`,
  `updateProfile`, `deleteProfile`.
- **Controller** (`controllers/profileController.js`) — receives the
  request, calls the model, and shapes the HTTP response. All errors are
  passed to `next(err)` so they reach the centralized error handler.
- **Routes** (`routes/profileRoutes.js`) — an `express.Router()` instance
  mapping each HTTP method + path to a controller function, mounted in
  `app.js` under `/api/profiles`.

<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/7cbaad81-8c3b-42c7-bc9a-4caedfb4009b" />

## Step 4: API Endpoints

| Method | Endpoint             | Description             |
|--------|-----------------------|--------------------------|
| GET    | `/api/profiles`       | Retrieve all profiles    |
| GET    | `/api/profiles/:id`   | Retrieve a specific profile |
| POST   | `/api/profiles`       | Create a new profile     |
| PUT    | `/api/profiles/:id`   | Update an existing profile |
| DELETE | `/api/profiles/:id`   | Delete a profile          |

A profile object has the shape:

```json
{
  "id": 1,
  "name": "Aidana Serik",
  "email": "aidana.serik@example.com",
  "title": "Backend Developer",
  "bio": "Aspiring Node.js developer who enjoys building REST APIs."
}
```

### Example: POST /api/profiles

Request body:
```json
{
  "name": "Dana Omarova",
  "email": "dana.o@example.com",
  "title": "Software Engineer",
  "bio": "I build things."
}
```

Response — `201 Created`:
```json
{
  "success": true,
  "data": {
    "id": 3,
    "name": "Dana Omarova",
    "email": "dana.o@example.com",
    "title": "Software Engineer",
    "bio": "I build things."
  }
}
```


## Step 5: Middleware & Error Handling

- **`validateProfile`** runs before `POST`/`PUT` and checks that `name`,
  `email`, `title`, and `bio` are present and that the email is
  well-formed. Missing/invalid fields → `400 Bad Request`.
- **404 handler** — any unmatched route, or a profile `:id` that doesn't
  exist, returns `404 Not Found`.
- **Centralized error handler** (`middleware/errorHandler.js`), registered
  last in `app.js`, catches every error passed via `next(err)` and returns
  a consistent JSON shape:
  ```json
  { "success": false, "status": 400, "error": "message here" }
  ```
- Any uncaught/unexpected error defaults to `500 Internal Server Error`.
<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/ebff6253-23bc-44aa-a08b-4824c327730a" />


## Step 6: Testing with Postman

Import `postman_collection.json` (Postman → Import → select the file) to
get every endpoint pre-built, including both valid and invalid examples.

Test at least:
- [ ] GET all profiles
- [ ] GET one profile by id (valid id)
- [ ] GET one profile by id (invalid/missing id → 404)
- [ ] POST a new profile (valid body → 201)
- [ ] POST a new profile (missing fields → 400)
- [ ] PUT to update a profile (valid → 200)
- [ ] DELETE a profile (valid → 200)
- [ ] Request an unknown route (→ 404)

<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/e6b03d7f-f028-4c97-a46b-4bd5d30e07f8" />
<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/81e581e2-1118-4f68-8dbb-97ddf354fa89" />
<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/3dfd7103-5b2c-4f72-8721-87fe26f9ba4f" />
<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/f59de82c-be22-471c-a4ad-fa5805b25332" />
<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/5af9f9ae-31bc-48d9-b6e4-6a104dcb53bc" />
<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/b2f164e6-cbab-4efd-b3d2-18056263c586" />


## Notes

- Data is stored in-memory (a JS array), so it resets whenever the server
  restarts. This satisfies the assignment's "arrays or JSON files" option;
  swapping in a JSON file would only require changing `models/profileModel.js`.
- Remember: the live defense asks you to explain *why* the code is
  structured this way (MVC, modular routing, middleware order) — make sure
  you can walk through each file, not just run it.
