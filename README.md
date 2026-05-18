# Final_fitness
FitTrack is a workout tracking application that allows users to record workouts, monitor calories burned, and view exercise information.
# FitTrack – Fitness Tracker App

## Description
FitTrack is a fitness tracking web application that allows users to record workouts, track calories burned, and search for exercise information. Users can add workout data, view workout history, and visualize fitness statistics using charts.

This project was created for INST 377 and demonstrates full-stack web development using Node.js, Express.js, Supabase, Fetch API, and JavaScript libraries.

---

## Target Browsers
This application is designed for use on modern desktop browsers including:

- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Safari

---

## Developer Manual
See information below for setup and development instructions.

---

# Developer Manual

## Installation Instructions

1. Clone the repository:

```bash
git clone YOUR_GITHUB_LINK
```

2. Open the project folder:

```bash
cd fitness-tracker
```

3. Install dependencies:

```bash
npm install
```

---

## Running the Application

Start the server using:

```bash
node server.js
```

The application should run on:

```text
http://localhost:3000
```

---

## Project Structure

```text
project-folder/
│
├── public/
│   ├── index.html
│   ├── about.html
│   ├── fitness.html
│   ├── style.css
│   └── script.js
│
├── docs/
│
├── server.js
├── package.json
├── vercel.json
└── README.md
```

---

# API Endpoints

## GET /fitness

Retrieves all workout data from the Supabase database.

Example response:

```json
[
  {
    "workout_type": "Running",
    "Calories": 400
  }
]
```

---

## POST /fitness

Adds a new workout to the database.

Example body:

```json
{
  "workout_type": "Running",
  "date": "2026-05-17",
  "Time_start": "08:00",
  "Time_end": "09:00",
  "Calories": 400
}
```

---

## GET /exercise

Retrieves exercise information from an external API.

Example:

```text
/exercise?name=running
```

---

# JavaScript Libraries Used

## Chart.js
Used to display workout calorie charts and statistics.

## AOS Animation Library
Used to create scrolling animations and improve user interface appearance.

---

# Known Bugs

- Mobile responsiveness can still be improved.
- Charts may duplicate when refreshing data multiple times.
- External API may occasionally limit requests.

---

# Future Development

Future improvements for the project include:

- User login and authentication
- Personalized workout goals
- Workout reminders
- Improved mobile responsiveness
- Dark mode support

---

# Deployment

This project is deployed using Vercel.

The GitHub repository is public and contains all project files and documentation.