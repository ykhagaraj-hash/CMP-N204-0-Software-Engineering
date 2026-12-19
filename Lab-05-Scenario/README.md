# Lab 5 – Scenario Reference Implementation

## Scenario
This package models a proposed **Student Support Request Tracker**. Students can
submit support requests, staff can view requests, update their status, and remove
requests when appropriate.

**Important:** The official Lab 5 scenario sheet was not available when this
reference package was prepared. This is a proposed practice scenario and must
not be represented as the university's confirmed scenario. Check the official
Lab 5 instructions and adapt the work to the assigned scenario before submission.

## Requirements
- Node.js LTS (Node.js 18 or later recommended)
- npm (bundled with Node.js)

## Run the model
Open this folder in Visual Studio Code or PowerShell:

```bash
node src/scenario-app.js
```

## Run the tests
```bash
node --test test/scenario-app.test.js
```

The tests cover listing, finding, creating, validating, updating and deleting
support requests. Test results must be generated on your own computer before
being reported as practical evidence.

## Files
- `src/scenario-app.js` – scenario model functions and sample data.
- `test/scenario-app.test.js` – Node.js built-in tests.
- `SCREENSHOT_GUIDE.md` – capture instructions.
- `Screenshots_To_Add/` – add genuine screenshots captured from your environment.

## Evidence screenshots
1. `LAB05_01_Scenario_Requirements_Model.png` – show the scenario requirements
   and model functions in your editor.
2. `LAB05_02_Scenario_Test_Results.png` – show the actual command and test
   runner output in your terminal.
