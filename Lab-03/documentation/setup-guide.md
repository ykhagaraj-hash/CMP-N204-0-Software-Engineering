# Lab 3 – Setup Guide

## Option A: Run with Docker (recommended for this example)
1. Install Docker Desktop for your operating system.
2. Start Docker Desktop and wait until its engine is running.
3. Open PowerShell or a terminal in the `Lab-03` project directory.
4. Check installation with `docker --version` and `docker compose version`.
5. Build and start the application using `docker compose up --build`.
6. Open `http://localhost:3000`.
7. Stop with `Ctrl+C`, then run `docker compose down`.

## Option B: Run with Node.js
1. Install Node.js 20 or later.
2. Check with `node --version` and `npm --version`.
3. Open a terminal in the `Lab-03` project directory.
4. Run `npm install`.
5. Run `npm start`.
6. Open `http://localhost:3000`.
7. Stop the server with `Ctrl+C`.

## API verification
Open `http://localhost:3000/api/health`. A successful response should contain a JSON object with `"status": "ok"`.

## Notes
These instructions describe the supplied example project. Follow the official Lab 3 sheet if it specifies different software, versions, commands or configuration.
