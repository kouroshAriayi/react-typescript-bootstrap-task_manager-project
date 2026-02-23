# Task Manager App (React + TypeScript)

A simple and well-structured task management application built with React and TypeScript.  
This project was developed step by step with a focus on clean architecture, reusable logic, and type safety.

---

## Description

This application allows users to manage their tasks efficiently by adding, editing, and validating tasks.  
Special attention has been given to proper state management, separation of concerns, and scalable structure.

---

## Features

- Add new tasks
- Edit existing tasks
- Prevent duplicate task titles
- Toast notifications for success and error messages
- Modal-based task creation and editing
- Clean and scalable project structure
- Fully typed with TypeScript

---

## Business Rules

- Task title cannot be empty
- Task titles must be unique
- While editing a task, its own title is ignored in duplicate checks
- Proper error feedback is shown using toast notifications

---

## Technologies Used

- React
- TypeScript
- Context API
- Custom Hooks
- Bootstrap