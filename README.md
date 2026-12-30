TravelogueHub
A travel-journal web app for browsing and sharing places worth visiting.
Live demo: https://travelogue-zgg3.onrender.com
The demo runs on Render's free tier, so the first visit after a period of inactivity may take about a minute to wake up.
Features
Browse a list of places and search by name
View a detail page for each place
Register and log in with JWT-based authentication
Create a place with a title, location, description, and image URL
Edit or delete places you created; other users' places are protected by author checks on the API
Tech Stack
Frontend: React, TypeScript, React Router, Vite
Backend: Node.js, Express, REST API
Database: MongoDB Atlas with Mongoose
Auth: JWT bearer tokens, passwords hashed with passport-local-mongoose
Deployment: Render (single web service; Express serves the built React client and the API)
Architecture
The React client talks to the Express server over HTTP/JSON:
GET /api/places — list places
GET /api/places/:id — place detail
POST /api/places — create a place (requires a JWT)
PUT /api/places/:id — edit your own place (requires a JWT)
DELETE /api/places/:id — delete your own place (requires a JWT)
POST /api/auth/register — create an account, returns a JWT
POST /api/auth/login — log in, returns a JWT
In development, Vite proxies /api requests to the Express server. In production, Express serves the built client from client/dist alongside the API, so the whole app runs from one origin.
Running Locally
Prerequisites: Node.js 24 and a MongoDB database (for example, a free MongoDB Atlas cluster).
Install backend dependencies and start the API:
   npm install
   node app.js
In a second terminal, install frontend dependencies and start Vite:
   cd client
   npm install
   npm run dev
Open http://localhost:5173
Create a .env file in the repository root with:
DB_URL=<your MongoDB connection string>
JWT_SECRET=<a long random string>
MAPBOX_TOKEN=<legacy placeholder>
CLOUDINARY_CLOUD_NAME=<legacy placeholder>
CLOUDINARY_KEY=<legacy placeholder>
CLOUDINARY_SECRET=<legacy placeholder>
Deployment Notes
Build command: npm install && cd client && npm install --include=dev && npm run build
  (--include=dev is required because NODE_ENV=production otherwise skips the Vite/TypeScript build tools, which live in devDependencies.)
Start command: npm start
Pin NODE_VERSION to the version used locally (24.16.0); newer Node versions can break the older MongoDB driver this project depends on.
Set NODE_ENV=production, DB_URL, and JWT_SECRET in the host's environment settings. Never commit real secrets.
Photo Credits
Seed place photos are from Wikimedia Commons:
Banff — "Banff from Sulphur Mountain 2020" by Ethan Sahagun, CC BY-SA 4.0
Kyoto — "Yasaka no Tō 20211123-1" by Suicasmo, CC BY-SA 4.0
Lake Louise — "Sunrise Reflections - Lake Louise, Alberta, Canada" by TerryDOtt, CC BY 2.0
Moraine Lake — "Moraine Lake 17092005" by Gorgo, public domain
Peyto Lake — "Peyto Lake-Banff NP-Canada" by Tobias Alt (Tobi 87), CC BY-SA 4.0
Roadmap
Photo file uploads (currently images are added by URL)
Comments and reviews in the React client
Interactive map
Dependency upgrades for the legacy server-rendered code