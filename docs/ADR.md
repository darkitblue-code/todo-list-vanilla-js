Architecture Decision Records (ADR)

Project: To-Do List

ADR-001: Use of HTML, CSS and JavaScript

Status: Accepted.

Context:

The project requires a simple web application that runs in a browser.

Decision:

HTML5, CSS3 and vanilla JavaScript were selected without additional frameworks.

Rationale:

These technologies allow the application to be developed without unnecessary dependencies and provide an opportunity to learn core frontend development concepts.

ADR-002: Use of LocalStorage

Status: Accepted.

Context:

The application needs to preserve tasks after the page is refreshed.

Decision:

LocalStorage was selected for local data persistence.

Rationale:

LocalStorage stores data directly in the browser without requiring a backend server or database.

ADR-003: Store Tasks in a JavaScript Array

Status: Accepted.

Context:

The application needs a data structure for managing tasks.

Decision:

Tasks are stored in a JavaScript array.

Rationale:

Arrays allow tasks to be added, accessed and processed efficiently.

ADR-004: Dynamic DOM Manipulation

Status: Accepted.

Context:

The task list needs to update without reloading the page.

Decision:

DOM elements are created dynamically using "document.createElement()" and inserted using "appendChild()".

Rationale:

This approach allows the interface to be updated dynamically.

ADR-005: No External Frameworks

Status: Accepted.

Context:

The project is intended to develop fundamental frontend programming skills.

Decision:

No external JavaScript or CSS frameworks were used.

Rationale:

Keeping the project framework-free makes the code easier to understand and maintain.