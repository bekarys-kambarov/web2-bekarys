# BMI Calculator — Assignment 1 (Server-Side Programming Fundamentals with Node.js)

**Name:** Bekarys Kambarov
**Group:** SE-2514

## Objective
A simple BMI (Body Mass Index) calculator built with Node.js and Express. This project demonstrates routing and HTTP request handling: a GET route renders an input form, and a POST route validates the input, calculates the BMI, and returns the result with color-coded styling.

## Steps

### Step 1: Project Initialization
Initialized the project with `npm init -y` and installed Express using `npm install express`.

### Step 2: Setting up the Express Server
Created `server.js` and configured the server to listen on port 3000.
<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/da4add36-aba5-4483-8979-e8e9fd9b8074" />

### Step 3: Middleware & Request Parsing
Added `express.urlencoded({ extended: true })` so form data sent via POST is accessible through `req.body`.
<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/9a105a34-237c-4901-8336-cf7dec067f29" />

### Step 4: GET / Route — Input Form
Implemented the `GET /` route, which renders an HTML form asking for weight (kg) and height (m).
<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/1491f0e2-2838-42da-915c-e85ff18a9d71" />

### Step 5: POST /calculate-bmi Route — Validation & Calculation
Implemented the `POST /calculate-bmi` route:
- Validates that weight and height are numbers greater than 0 (server-side).
- Calculates BMI using the formula `BMI = weight / height²`.
- Determines the category: Underweight, Normal weight, Overweight, or Obese.

<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/4fdfb851-404b-4206-8563-59a0e7851e28" />


### Step 6: Displaying the Result with Color Coding
The result is displayed with a color depending on the category: blue for Underweight, green for Normal, orange for Overweight, red for Obese.

<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/526c3c36-fe9b-4cc3-82c7-9eb6f8ca07a0" />


<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/bcfe2be4-6b55-449c-b209-bb2b857c32e8" />


### Step 7: Client-Side Validation (Alert)
Added a check on the browser side: if a negative number is entered, an alert pops up and the form is not submitted.

<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/12ed9a29-77bb-4047-a688-230852085379" />


### Step 8: Styling (CSS)
Created `public/style.css`: styled the form, input fields, button, page centering, and the result's category colors.
<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/e732f121-3c7f-455f-99bb-d5f869adef1d" />

<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/3f76c171-dfcf-4d36-a5e8-8e3172d16f57" />


## Summary
During this assignment, I learned things I wasn't familiar with before. For example, routes like GET and POST.
The most challenging part was handling validation correctly — making sure invalid input 
(negative numbers,missing fields) was rejected both in the browser (using JavaScript and alert()) and on the server

## How to Run This Project
bash
npm install
node server.js
Then open `http://localhost:3000` in your browser.

## Project Structure
assignment1/
├── server.js          
├── package.json
├── public/
│   └── style.css       
└── README.md
