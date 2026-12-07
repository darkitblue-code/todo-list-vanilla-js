SPEC.md

To-Do-List V2.0

1. Project Overview

To-Do-List V2.0 is an improved version of the original task management application.

Version 2.0 introduces task editing, task identifiers, completion status persistence, improved task deletion, and input validation.

2. Technologies

- HTML
- CSS
- JavaScript
- LocalStorage

3. Data Structure

Each task is represented as an object containing the following properties:

Property| Type| Description
id| Number| Task identifier
text| String| Task content
completed| Boolean| Task completion status

Example task object:

{
    id: Date.now(),
    text: "Example task",
    completed: false
}

Tasks are stored in an array named "tasks".

4. Application Features

4.1 Adding Tasks

- Adding new tasks through a form.
- Removing leading and trailing whitespace.
- Validating task content.
- Minimum task length: 3 characters.

4.2 Displaying Tasks

- Displaying tasks in a list.
- Creating list elements dynamically using JavaScript.
- Re-rendering the task list after changes.

4.3 Task Completion

- Changing task completion status by clicking the list item.
- Toggling the "completed" property between "true" and "false".
- Visually marking completed tasks.
- Saving completion status in LocalStorage.

4.4 Deleting Tasks

- Deleting a selected task.
- Updating the "tasks" array using the "filter()" method.
- Updating LocalStorage.
- Re-rendering the task list.
- Preserving the completion status of remaining tasks.

4.5 Editing Tasks

- Editing the content of an existing task.
- Using "prompt()" to enter new task content.
- Allowing the user to cancel editing.
- Validating the new content.
- Updating the task object in the "tasks" array.
- Saving changes in LocalStorage.
- Re-rendering the task list.
- Preserving the task's previous completion status.

4.6 Task Identifiers

- Each task receives an identifier generated using "Date.now()".
- Identifiers allow individual tasks to be identified during deletion and updates.

4.7 LocalStorage

- Saving the tasks array in LocalStorage.
- Loading previously saved tasks when the application starts.
- Restoring the task list after refreshing the page.
- Saving changes to task content and completion status.
- Removing deleted tasks from the stored array.

5. Data Validation

The application validates task content when adding and editing tasks.

Validation rules:

- Task content must contain at least 3 characters.
- Leading and trailing whitespace is removed using "trim()".
- Text consisting only of whitespace is rejected.
- Cancelling the editing operation does not modify the task.
- Invalid task content is not saved.

6. Version Limitations

Version 2.0 does not include:

- Task categories.
- Task priorities.
- Due dates and reminders.
- Recurring tasks.
- Task filtering and search.
- Task sorting.

These features may be introduced in future versions.