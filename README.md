# Management App (React + Vite)

This repository contains a simple educational management application built with React and Vite. The goal is to manage subjects, courses, batches, and students with validation and state integrity. State is centralized using useReducer and persisted to localStorage.

## Features

- Add/view/delete subjects, courses, batches, students
- Validation rules enforce required fields, duplicate prevention, relationship constraints, and time conflicts
- Reactive dashboard with totals
- Centralized state with context + reducer
- LocalStorage persistence for data
- Simple edit functionality for subjects
- Navigation via React Router

## Getting Started

Install dependencies:

`ash
npm install
`

Run the development server:

`ash
npm run dev
`

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage

Navigate using the links at the top of the page to access each module. Forms include inline validation and buttons are disabled until inputs are valid. Delete actions prompt for confirmation.

Feel free to explore the code under src/pages and src/context for implementation details.

## Development Notes

- The AppContext provides global state; reducer actions are defined in src/context/reducer.js
- Validation helpers are in src/context/validation.js
- Local storage hook is in src/context/useLocalStorage.js

## License

This project is for learning purposes. No license specified.
