# Proposed Scenario Requirements – Student Support Request Tracker

> Proposed practice scenario only. Confirm the actual scenario in the official
> Lab 5 assessment sheet before using this as the assessed solution.

## Objective
Provide a simple model for recording and tracking student support requests.

## Functional requirements
- Create a support request with student name, category and description.
- List all requests.
- Retrieve a request by its numeric ID.
- Update a request status.
- Delete a request.
- Reject incomplete request data and unsupported status values.

## Data model
Each request contains:
- `id`: unique numeric identifier
- `studentName`: student's name
- `category`: support category
- `description`: short explanation of the issue
- `status`: `Open`, `In Progress` or `Resolved`

## Model functions
- `getAllRequests()`
- `getRequestById(id)`
- `createRequest(data)`
- `updateRequestStatus(id, status)`
- `deleteRequest(id)`

## Acceptance checks
- Existing records can be listed and found.
- New records receive an ID and default to `Open`.
- Missing required fields are rejected.
- Valid status changes are saved.
- Existing records can be deleted.
- Unknown IDs return `null` or `false` as appropriate.
