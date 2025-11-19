# REST Client - POSTMAN Clone

A full-stack REST client application similar to POSTMAN, built with Next.js and Express.

## Features

### Backend (Express + MikroORM)
- ✅ REST API supporting GET, POST, PUT, DELETE methods
- ✅ MikroORM integration with PostgreSQL (Neon Database)
- ✅ Request history storage with timestamps
- ✅ Pagination support for efficient data handling
- ✅ CORS enabled for frontend communication

### Frontend (Next.js + React)
- ✅ Clean UI for making HTTP requests
- ✅ Support for custom headers and request body
- ✅ Real-time response display (no page reload)
- ✅ Request history with pagination
- ✅ Reload previous requests with one click
- ✅ Status code indicators
- ✅ Responsive design with Tailwind CSS

## Tech Stack

**Backend:**
- Node.js + Express
- TypeScript
- MikroORM (PostgreSQL)
- Neon Database (Serverless PostgreSQL)
- Axios for HTTP requests

**Frontend:**
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

## Setup Instructions

### Backend

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```
PORT=4000
DATABASE_URL=your_neon_database_url
```

4. Run migrations:
```bash
npx mikro-orm migration:up
```

5. Start the server:
```bash
npm run dev
```

Backend will run on `http://localhost:4000`

### Frontend

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## API Endpoints

### POST /api/request
Make an HTTP request and store it in history.

**Request Body:**
```json
{
  "method": "GET|POST|PUT|DELETE",
  "url": "https://api.example.com/endpoint",
  "headers": { "Content-Type": "application/json" },
  "body": "request body"
}
```

### GET /api/history
Get paginated request history.

**Query Parameters:**
- `page` (default: 1)
- `limit` (default: 10)

## Usage

1. Start both backend and frontend servers
2. Open `http://localhost:3000` in your browser
3. Enter request details (method, URL, headers, body)
4. Click "Send Request" to execute
5. View response and status code
6. Check history section for all previous requests
7. Click "Reload" on any history item to resend it

## Database Schema

**request_history table:**
- `id` - Primary key
- `method` - HTTP method (GET, POST, PUT, DELETE)
- `url` - Request URL
- `headers` - JSON object of headers
- `body` - Request body (text)
- `response` - Response data (text)
- `status_code` - HTTP status code
- `timestamp` - Request timestamp

## Features Implemented

✅ Multiple HTTP methods (GET, POST, PUT, DELETE)
✅ Custom headers support
✅ Request body support
✅ Response rendering without page reload
✅ MikroORM for database operations
✅ Pagination for large datasets
✅ Request history tracking
✅ One-click request reload
✅ Clean, intuitive UI
