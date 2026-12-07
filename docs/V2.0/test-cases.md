Test Cases

To-Do-List V2.0

1. Testing Objective

The purpose of testing was to verify the correctness of the new features introduced in version 2.0.

Testing covered input validation, task editing, event handling, and preservation of task completion statuses.

2. Test Cases

TC-001: Adding a Task Shorter Than 3 Characters

Action:

Attempt to add a task containing fewer than 3 characters.

Expected Result:

The task is not added to the list or saved in LocalStorage.

Actual Result:

The task is rejected.

Status: PASS

TC-002: Adding a Task Containing Only Whitespace

Action:

Attempt to add a task consisting only of whitespace characters.

Expected Result:

The task is not added to the list or saved in LocalStorage.

Actual Result:

The task is rejected.

Status: PASS

TC-003: Editing a Task to Fewer Than 3 Characters

Action:

Attempt to change an existing task's content to fewer than 3 characters.

Expected Result:

The invalid content is rejected. The original task content remains unchanged.

Actual Result:

The invalid content is rejected.

Status: PASS

TC-004: Cancelling Task Editing

Action:

Start editing a task and cancel the operation.

Expected Result:

The task content remains unchanged.

Actual Result:

The original task content is preserved.

Status: PASS

TC-005: Editing a Task Without Changing Its Completion Status

Action:

Mark a task as completed and then edit its content using the Edit button.

Expected Result:

The task content is updated while its completion status remains unchanged.

Actual Result:

The task completion status is preserved after editing.

Status: PASS

TC-006: Deleting a Task Without Changing the Completion Status of Remaining Tasks

Action:

Create multiple tasks with different completion statuses and delete one of them.

Expected Result:

The selected task is deleted. The remaining tasks retain their previous completion statuses.

Actual Result:

The remaining tasks preserve their completion statuses.

Status: PASS

3. Test Summary

Result| Count
Passed| 6
Failed| 0
Total| 6

Overall Testing Status: PASSED

All six test cases were completed successfully.