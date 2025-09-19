# Odisha Hospitals API

Node.js Express server to fetch nearby hospitals in Odisha using Google Places API.

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Create your `.env` file:**
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Add your Google Maps API Key to the `.env` file.
3. **Run the server:**
   - For production:
     ```bash
     npm start
     ```
   - For development (auto-restart):
     ```bash
     npm run dev
     ```

## Usage

- The server runs on `http://localhost:5000` (or your configured PORT).
- Example request:
  ```
  http://localhost:5000/hospitals?lat=20.2961&lng=85.8245
  ```
  - `lat` and `lng` are optional. Defaults to Bhubaneswar coordinates if not provided.

## Environment Variables

- `PORT`: Server port (default: 5000)
- `GOOGLE_MAPS_API_KEY`: Your Google Maps API Key

## Dependencies
- express
- dotenv
- node-fetch
- nodemon (dev)

## License
MIT
