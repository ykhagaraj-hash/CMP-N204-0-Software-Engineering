# Lab 4 – Routing Requests

## Purpose
This folder contains a reference Express application demonstrating fixed routes,
logging middleware, named URL parameters, a record lookup, and a not-found handler.

## Requirements
- Node.js LTS
- npm

## Setup
Open this folder in Visual Studio Code or a terminal, then run:

```bash
npm install
npm start
```

The server listens at `http://localhost:3000`.

## Routes to inspect
| Method | URL | Purpose |
|---|---|---|
| GET | `/` | Root fixed route |
| GET | `/roehampton` | Second fixed route |
| GET | `/students` | Return sample student records |
| GET | `/hello/Akash` | Demonstrate a named `:id` parameter |
| GET | `/user/Khagaraj` | Demonstrate a named `:name` parameter |
| GET | `/student/Amit/101` | Demonstrate two named parameters |
| GET | `/student-record/101` | Look up a sample student by ID |

## Logging
Morgan's `dev` logger is enabled. Requests appear in the terminal while the
server is running.

## Important scope note
This is a standalone reference implementation. The record lookup uses an
in-memory array so it can run without a database. If the official Lab 4 sheet
requires a MySQL/database query, use the official university scaffold and
implement its specified parameterised query rather than treating this example
as a substitute.

## Evidence to capture
Save your own genuine screenshots in `Screenshots_To_Add/`:
- `LAB04_01_Express_Route_Handlers.png` – `src/app.js` showing fixed routes,
  logging middleware and named URL parameters.
- `LAB04_02_Route_Test_Results.png` – browser/HTTP client responses and
  terminal request logs from your running application.

## Run the included test
```bash
npm test
```
The test checks that the application module exports an Express app. It does
not replace testing each route in a browser or HTTP client.
