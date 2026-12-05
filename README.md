To-Do List

A simple task management web application built with HTML5, CSS3 and vanilla JavaScript.

Overview

To-Do List is a beginner-friendly web application that allows users to manage their daily tasks directly in a web browser.

The application provides basic task management functionality and uses LocalStorage to preserve tasks between page refreshes.

Features

- Add new tasks.
- Display tasks in a list.
- Mark tasks as completed.
- Delete tasks from the list.
- Save tasks in browser LocalStorage.
- Restore saved tasks after refreshing the page.
- Prevent empty task submissions.

Technologies

- HTML5
- CSS3
- JavaScript (Vanilla JavaScript)
- LocalStorage API
- JSON

Project Structure

TO-DO-LIST/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── docs/
    ├── test-cases.md
    ├── SPEC.md
    └── ADR.md

Getting Started

1. Clone the repository

git clone YOUR_REPOSITORY_URL

2. Open the project directory

cd todo-list

3. Run the application

Open "index.html" in your web browser.

No additional installation or backend server is required.

How It Works

Tasks are created dynamically using JavaScript DOM manipulation.

The application stores task data in LocalStorage using JSON serialization.

When the page loads, previously saved tasks are retrieved and displayed in the task list.

Testing

The application was tested during implementation.

Testing covered:

- Task creation.
- Empty input validation.
- Task completion.
- Task deletion from the visible list.
- LocalStorage data persistence.
- Restoring tasks after refreshing the page.

Detailed test scenarios are available in:

"docs/test-cases.md"

Documentation

Additional technical documentation:

- "Software Specification" (docs/SPEC.md)
- "Architecture Decision Records" (docs/ADR.md)
- "Test Cases" (docs/test-cases.md)

Known Limitations

- Deleting a task does not currently update LocalStorage.
- Completed task status is not persisted.
- Task editing is not available.
- Tasks are stored locally and are not synchronized between devices.
- CSS styling is currently limited to basic completion styling.

Project Status

Version: 1.0

Status: Completed

This is the first version of the project. Further improvements and features may be introduced in future versions.

License

No license has been specified yet.
