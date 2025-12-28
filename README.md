# Assignment 2 – Backend API Integration & Service Development

## Overview
This project is a backend-based web application built with Node.js and Express.
The main goal of the project is to demonstrate server-side API integration,
data processing, and frontend data display.

All third-party API requests are handled strictly on the server side.

---

## Features

### 1. Weather API Integration
The server retrieves real-time weather data using the OpenWeather API and returns
processed JSON data to the client.

Returned weather data includes:
- Temperature
- Weather description
- Coordinates
- Feels-like temperature
- Wind speed
- Country code
- Rain volume for the last 3 hours (if available)

### 2. Additional API Integration
An additional third-party API is integrated on the server side to enhance functionality.
The retrieved data is processed on the backend and displayed on the frontend.

---

## Technologies Used
- Node.js
- Express.js
- OpenWeather API
- Additional third-party API
- HTML, CSS, JavaScript (Frontend)

---

## Project Structure
project-folder/
│── server.js
│── package.json
│── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│── README.md

---

## Installation and Setup

1. Clone the repository:
bash
git clone <repository-link>
2.	Navigate to the project folder:
cd project-folder
3.	Install dependencies:
npm install
4.	Create an .env file and add your API keys:
WEATHER_API_KEY=your_openweather_api_key
5.	Run the server:  
node server.js
6.	Open the application in your browser:
http://localhost:3000
API Usage

Weather Endpoint

The server sends a request to the OpenWeather API, processes the response,
and returns only the required fields to the client.

Additional API Endpoint

The server fetches data from an additional API and sends the processed result
to the frontend for display.

⸻

Design Decisions
	•	All API calls are handled on the backend to ensure security and clean architecture.
	•	The frontend only communicates with the backend server.
	•	Data is processed and simplified before being sent to the client.
	•	The interface is designed to be responsive and user-friendly.

⸻

Testing

All backend routes were tested using Postman.
The frontend was tested by requesting data through the browser interface.

