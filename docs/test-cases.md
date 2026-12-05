Test Cases

Project: To-Do List

Version: 1.0

TC-01: Add a Task

Objective: Verify that a user can add a new task.

Steps:

1. Open the application.
2. Enter a task in the input field.
3. Click the "Add" button.

Expected Result: The task appears in the task list.

Status: Passed.

TC-02: Empty Input Validation

Objective: Verify that empty tasks cannot be added.

Steps:

1. Leave the input field empty.
2. Submit the form.

Expected Result: No empty task is added.

Status: Passed.

TC-03: Mark a Task as Completed

Objective: Verify task completion functionality.

Steps:

1. Add a task.
2. Click on the task text.

Expected Result: The task text is crossed out and changes color.

Status: Passed.

TC-04: Delete a Task

Objective: Verify that a task can be removed from the list.

Steps:

1. Add a task.
2. Click the "Delete" button.

Expected Result: The task disappears from the list.

Status: Passed.

TC-05: Save Tasks

Objective: Verify that tasks are saved in LocalStorage.

Steps:

1. Add a task.
2. Inspect LocalStorage.

Expected Result: The task is stored under the "tasks" key.

Status: Passed.

TC-06: Restore Tasks

Objective: Verify that saved tasks are restored after refreshing the page.

Steps:

1. Add a task.
2. Refresh the page.

Expected Result: The saved task appears in the task list.

Status: Passed.

TC-07: Persistent Task Deletion

Objective: Verify that deleted tasks are also removed from LocalStorage.

Expected Result: The deleted task does not reappear after refreshing the page.

Status: Failed. This limitation is known in version 1.0.