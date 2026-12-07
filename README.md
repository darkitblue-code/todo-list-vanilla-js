To-Do List

A task management web application built with HTML5, CSS3 and vanilla JavaScript.

Overview

To-Do List is a beginner-friendly web application that allows users to manage their daily tasks directly in a web browser.

The application provides task management functionality and uses LocalStorage to preserve tasks between page refreshes.

Version 2.0 introduces task editing, unique task identifiers, persistent completion status, improved task deletion and input validation.

Features

- Add new tasks.
- Display tasks in a list.
- Mark tasks as completed.
- Edit existing tasks.
- Delete tasks from the list.
- Generate task identifiers.
- Save tasks in browser LocalStorage.
- Restore saved tasks after refreshing the page.
- Persist task completion status.
- Validate task content.
- Require a minimum of 3 characters for task content.
- Prevent whitespace-only submissions.
- Preserve task completion status when editing or deleting tasks.

Technologies

- HTML5
- CSS3
- JavaScript (Vanilla JavaScript)
- LocalStorage API
- JSON

Project Structure

TO-DO-LIST/
│
├── V1.0/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── V2.0/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── docs/
│   ├── V1.0/
│   │   ├── ADR.md
│   │   ├── SPEC.md
│   │   └── test-cases.md
│   │
│   └── V2.0/
│       ├── ADR.md
│       ├── SPEC.md
│       └── test-cases.md
│
└── README.md

Getting Started

Clone the repository

git clone YOUR_REPOSITORY_URL

Open the project

Navigate to the project directory:

cd To-Do-List

Open the "V2.0/index.html" file in your web browser.

No additional installation or backend server is required.

How It Works

Tasks are created dynamically using JavaScript DOM manipulation.

Each task is represented as an object containing:

- "id", task identifier.
- "text", task content.
- "completed", task completion status.

Tasks are stored in an array named "tasks".

The application uses LocalStorage to save task data in JSON format.

When the page loads, previously saved tasks are retrieved and displayed in the task list.

Task changes, including editing, completion status updates and deletion, are saved in LocalStorage.

Testing

Version 2.0 was tested during implementation.

Testing covered:

- Adding tasks shorter than 3 characters.
- Adding tasks containing only whitespace.
- Editing tasks with invalid content.
- Cancelling task editing.
- Editing tasks without changing their completion status.
- Deleting tasks without changing the completion status of remaining tasks.

All 6 test cases passed successfully.

Detailed test scenarios are available in:

"docs/V2.0/test-cases.md"

Documentation

Technical documentation is organized by project version.

Version 1.0

- Software Specification: "docs/V1.0/SPEC.md"
- Architecture Decision Records: "docs/V1.0/ADR.md"
- Test Cases: "docs/V1.0/test-cases.md"

Version 2.0

- Software Specification: "docs/V2.0/SPEC.md"
- Architecture Decision Records: "docs/V2.0/ADR.md"
- Test Cases: "docs/V2.0/test-cases.md"

Known Limitations

- Tasks are stored locally and are not synchronized between devices.
- The application does not use a backend or database.
- User accounts and authentication are not available.
- Task categories, priorities and due dates are not implemented.
- Task filtering, searching and sorting are not implemented.

Project Status

Version: 2.0

Status: Completed

Version 2.0 improves the original application by introducing task editing, persistent completion status, improved deletion and input validation.

Further improvements and features may be introduced in future versions.

License

No license has been specified yet.
 
