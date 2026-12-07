ADR.md

Architecture Decision Records

To-Do-List V2.0

ADR-001: LocalStorage for Data Persistence

Status: Accepted

Context:

The application needs to preserve tasks after refreshing the page.

Decision:

LocalStorage is used to store the tasks array.

The data is converted to JSON using "JSON.stringify()" and retrieved using "JSON.parse()".

Consequences:

Tasks remain available after refreshing the page.

ADR-002: Task Data Structure

Status: Accepted

Context:

The application needs additional task properties to support editing, deletion, and completion tracking.

Decision:

Each task is represented as an object containing three properties:

- "id", task identifier.
- "text", task content.
- "completed", task completion status.

Consequences:

Each task can be individually identified and modified.

ADR-003: Task Identifiers

Status: Accepted

Context:

The application needs a way to identify individual tasks.

Decision:

The "Date.now()" method is used to generate task identifiers.

Consequences:

Tasks can be identified during deletion and updates.

ADR-004: Task Deletion

Status: Accepted

Context:

Deleting a task must update the application data and LocalStorage.

Decision:

The "filter()" method is used to remove the selected task from the "tasks" array.

After deletion, LocalStorage is updated and the task list is rendered again.

Consequences:

The task array, LocalStorage, and displayed list remain synchronized.

ADR-005: Task Editing

Status: Accepted

Context:

Users need to modify existing task content.

Decision:

The "prompt()" function is used to collect new task content.

After valid input, the task object is updated, LocalStorage is synchronized, and the task list is rendered again.

Cancelling the editing operation does not modify the task.

Consequences:

Users can edit existing tasks without creating new ones. The task completion status is preserved.

ADR-006: Input Validation

Status: Accepted

Context:

The application needs to prevent invalid task content from being added or saved.

Decision:

Input validation is implemented when adding and editing tasks.

The minimum task length is 3 characters. The "trim()" method is used to remove leading and trailing whitespace.

Consequences:

Tasks containing fewer than 3 characters or only whitespace are rejected.

ADR-007: Event Propagation

Status: Accepted

Context:

The task list item has a click event that changes the task completion status.

The Edit and Delete buttons are located inside the list item.

Decision:

The "event.stopPropagation()" method is used in the click event handlers of both buttons.

Consequences:

Clicking Edit or Delete does not trigger the click event of the parent list item and does not unintentionally change the task completion status.