# Cockroach Janta Party — Petition Portal

A simple Node.js + React web application where citizens can write petitions to Indian ministers across departments like Education, Health, Defence, and more.

## Features

- Browse ministers by department (Education, Health, Defence, Finance, etc.)
- View minister photos and titles
- Filter ministers by category
- Submit petitions with your name, title, and detailed message
- Petitions saved to `server/data/petitions.json`

## Tech Stack

- **Backend:** Node.js, Express
- **Frontend:** React, Vite
- **Storage:** JSON file (no database required)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later

### Install dependencies

```bash
npm install
npm install --prefix server
npm install --prefix client
```

### Run in development

```bash
npm run dev
```

This starts:
- API server at **http://localhost:3001**
- React app at **http://localhost:5173**

Open **http://localhost:5173** in your browser.

### Production build

```bash
npm run build
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | List all departments |
| GET | `/api/ministers` | List all ministers |
| GET | `/api/ministers?category=Health` | Filter by department |
| GET | `/api/ministers/:id` | Get one minister |
| POST | `/api/petitions` | Submit a petition |
| GET | `/api/petitions` | List all petitions |

## Adding Ministers

Edit `server/data/ministers.json` to add or update ministers:

```json
{
  "id": "unique-id",
  "name": "Minister Name",
  "title": "Minister of ...",
  "category": "Department Name",
  "image": "https://example.com/photo.jpg"
}
```
