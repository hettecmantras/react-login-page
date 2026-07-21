# React Login Page

A lightweight React login page demonstrating client-side validation and responsive styling. The project follows Create React App conventions inside the `frontend/` folder.

## Features

- Controlled inputs for email and password with real-time validation.
- Feedback for empty fields, invalid email format, and short passwords.
- Submit button disabled until validation passes and the form is ready.
- Console logging of successful submissions plus an on-page summary.

## Folder structure

- `frontend/` — contains the React application (public folder, source code, and npm configuration).

## Getting started

```bash
cd frontend
npm install
npm start
```

This starts the development server and opens the login page in your browser.

## Testing

```bash
npm test
```

## Notes

The form validation runs in the browser only, so there is no backend authentication. The submission result is logged to the browser console and shown in the status panel below the form.
