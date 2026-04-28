<h1 align="center">📚 Mini Class Scheduling & Dashboard System</h1>

<p align="center">A complete class scheduling system where teachers can manage 15-minute time slots and students can book available slots — built with Node.js, Express, MongoDB, and JWT authentication.</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-18%2B-brightgreen" alt="Node.js Version">
  <img src="https://img.shields.io/badge/Express.js-4.21.1-lightgrey" alt="Express Version">
  <img src="https://img.shields.io/badge/MongoDB-8.7.3-green" alt="MongoDB Version">
  <img src="https://img.shields.io/badge/JWT-Auth-blue" alt="JWT">
  <img src="https://img.shields.io/badge/Railway-Deployed-purple" alt="Railway">
  <img src="https://img.shields.io/badge/License-ISC-yellow" alt="License">
</p>

<p align="center">
  <strong>🔗 Live API:</strong> <code>https://mini-class-scheduling-and-dashboard-system-production.up.railway.app</code>
</p>

<hr>

<h2>📋 Overview</h2>

<p>This system enables a <strong>teacher</strong> to manage 15‑minute time slots with strict <strong>non-overlapping</strong> rules and past-date prevention. A <strong>student</strong> can browse available slots and instantly book them. The solution follows a clean MVC architecture with Node.js + Express, MongoDB, and optional JWT authentication.</p>

<p><strong>✅ Assignment Requirements Fully Implemented</strong></p>

<hr>

<h2>🚀 Features</h2>

<h3>👩‍🏫 Teacher Dashboard</h3>
<ul>
  <li>View teacher name (John Teacher)</li>
  <li>Total created slots counter</li>
  <li>Add new slot (date and start time)</li>
  <li>View all created slots sorted by date & time</li>
</ul>

<h3>⏱️ Smart Slot Rules</h3>
<ul>
  <li>⛔ <strong>No overlapping slots</strong> – Server-side validation prevents double booking</li>
  <li>🔒 <strong>Past time slots cannot be added</strong> – Date must be future</li>
  <li>🕒 <strong>Fixed 15‑minute duration</strong> – End time automatically calculated</li>
  <li>📌 <strong>Slot status</strong> – <code>available</code> or <code>booked</code></li>
</ul>

<h3>🎓 Student Experience</h3>
<ul>
  <li>View all available slots (status = available)</li>
  <li>Book a slot by providing student name</li>
  <li>After booking, slot status changes to <code>booked</code></li>
  <li>Booked slots no longer appear in available list</li>
</ul>

<h3>🔐 Authentication (Bonus)</h3>
<ul>
  <li>JWT-based user registration and login</li>
  <li>HTTP-only cookie storage for security</li>
  <li>Protected routes with authentication middleware</li>
  <li>Password hashing with bcryptjs</li>
</ul>

<h3>🔒 Security Features</h3>
<ul>
  <li>Helmet.js for HTTP headers security</li>
  <li>Rate limiting (3600 requests per 15 minutes)</li>
  <li>HPP (HTTP Parameter Pollution) protection</li>
  <li>CORS configuration for cross-origin requests</li>
</ul>

<hr>

<h2>🛠️ Tech Stack</h2>

<table>
  <thead>
    <tr>
      <th>Technology</th>
      <th>Version</th>
      <th>Purpose</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Node.js</td>
      <td>18+</td>
      <td>Runtime environment</td>
    </tr>
    <tr>
      <td>Express.js</td>
      <td>4.21.1</td>
      <td>Web framework</td>
    </tr>
    <tr>
      <td>MongoDB</td>
      <td>8.7.3</td>
      <td>Database</td>
    </tr>
    <tr>
      <td>Mongoose</td>
      <td>8.7.3</td>
      <td>ODM for MongoDB</td>
    </tr>
    <tr>
      <td>JWT</td>
      <td>9.0.2</td>
      <td>Authentication</td>
    </tr>
    <tr>
      <td>bcryptjs</td>
      <td>3.0.3</td>
      <td>Password hashing</td>
    </tr>
    <tr>
      <td>Nodemailer</td>
      <td>6.9.16</td>
      <td>Email service (bonus)</td>
    </tr>
  </tbody>
</table>

<hr>

<h2>📦 Project Structure (MVC Pattern)</h2>

<pre>
mini-class-scheduling-backend/
├── app/
│   ├── config/
│   │   └── config.js           # MongoDB, JWT, constants
│   ├── controllers/
│   │   ├── taskController.js   # Slot CRUD operations
│   │   └── userController.js   # User authentication
│   ├── middlewares/
│   │   └── authMiddleware.js   # JWT authentication middleware
│   ├── models/
│   │   ├── taskModel.js        # Slot schema
│   │   └── userModel.js        # User schema
│   ├── routes/
│   │   ├── task.route.js       # Slot endpoints
│   │   └── user.route.js       # User endpoints
│   └── utility/
│       ├── emailUtility.js     # Email sending utility
│       └── tokenUtility.js     # JWT encode/decode
├── index.js                    # Express app setup
├── server.js                   # Database connection & listener
├── package.json
└── README.md
</pre>

<hr>

<h2>📊 Database Schema</h2>

<h3>User Model</h3>
<pre>
{
  name: string;        // Required
  email: string;       // Required, Unique
  password: string;    // Required (hashed with bcrypt)
  createdAt: Date;     // Auto-generated
  updatedAt: Date;     // Auto-generated
}
</pre>

<h3>Slot (Task) Model</h3>
<pre>
{
  teacherName: string;            // Required (default: "John Teacher")
  slotDate: string;               // Required (YYYY-MM-DD format)
  startTime: string;              // Required (HH:MM format)
  endTime: string;                // Auto-calculated (startTime + 15 min)
  status: 'available' | 'booked'; // Default: 'available'
  bookedBy: string;               // Student name when booked
  createdAt: Date;                // Auto-generated
  updatedAt: Date;                // Auto-generated
}
</pre>

<hr>

<h2>🔌 API Endpoints</h2>

<h3>Slot Management (Teacher / Public)</h3>
<table>
  <thead>
    <tr>
      <th>Method</th>
      <th>Endpoint</th>
      <th>Description</th>
      <th>Request Body</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>POST</code></td>
      <td><code>/api/slots</code></td>
      <td>Create a 15-min slot</td>
      <td><code>{"slotDate":"2026-05-10","startTime":"09:00"}</code></td>
    </tr>
    <tr>
      <td><code>GET</code></td>
      <td><code>/api/slots</code></td>
      <td>Get all slots (teacher view)</td>
      <td>—</td>
    </tr>
    <tr>
      <td><code>GET</code></td>
      <td><code>/api/slots/available</code></td>
      <td>Get available slots (student view)</td>
      <td>—</td>
    </tr>
    <tr>
      <td><code>PATCH</code></td>
      <td><code>/api/slots/:id/book</code></td>
      <td>Book a slot</td>
      <td><code>{"studentName":"Alice"}</code></td>
    </tr>
    <tr>
      <td><code>DELETE</code></td>
      <td><code>/api/slots/:id</code></td>
      <td>Delete a slot</td>
      <td>—</td>
    </tr>
    <tr>
      <td><code>GET</code></td>
      <td><code>/api/slots/:id</code></td>
      <td>Get slot by ID</td>
      <td>—</td>
    </tr>
  </tbody>
</table>

<h3>Authentication Endpoints (Bonus)</h3>
<table>
  <thead>
    <tr>
      <th>Method</th>
      <th>Endpoint</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>POST</code></td>
      <td><code>/api/users/register</code></td>
      <td>Register new user</td>
    </tr>
    <tr>
      <td><code>POST</code></td>
      <td><code>/api/users/login</code></td>
      <td>Login & receive JWT token</td>
    </tr>
  </tbody>
</table>

<hr>

<h2>🔧 Installation & Setup</h2>

<h3>Prerequisites</h3>
<ul>
  <li>✅ Node.js (v18 or higher)</li>
  <li>✅ npm or yarn package manager</li>
  <li>✅ MongoDB Atlas account or local MongoDB instance</li>
</ul>

<h3>Step 1: Clone the Repository</h3>
<pre>
git clone https://github.com/your-username/mini-class-scheduling-backend.git
cd mini-class-scheduling-backend
</pre>

<h3>Step 2: Install Dependencies</h3>
<pre>
npm install
</pre>

<h3>Step 3: Configure MongoDB Connection</h3>
<p>Update <code>app/config/config.js</code> with your MongoDB connection string:</p>
<pre>
export const MONGODB_CONNECTION = "your_mongodb_connection_string";
export const JWT_SECRET = "your_jwt_secret_key";
export const PORT = 5050;
</pre>

<h3>Step 4: Run Development Server</h3>
<pre>
npm run dev
</pre>
<p>Server will start at: <code>http://localhost:5050</code></p>

<h3>Step 5: Build for Production</h3>
<pre>
npm start
</pre>

<hr>

<h2>🔑 Test Credentials</h2>

<h3>Register a New User</h3>
<pre>
curl -X POST http://localhost:5050/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Teacher",
    "email": "teacher@example.com",
    "password": "123456"
  }'
</pre>

<h4>Response:</h4>
<pre>
{
  "message": "User registered successfully",
  "userId": "507f1f77bcf86cd799439011"
}
</pre>

<h3>Login</h3>
<pre>
curl -X POST http://localhost:5050/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "teacher@example.com",
    "password": "123456"
  }'
</pre>

<h4>Response:</h4>
<pre>
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { ... },
  "message": "User Login SuccessFully"
}
</pre>

<p><strong>📌 Demo Teacher Name (hardcoded for slots):</strong> <code>John Teacher</code></p>

<hr>

<h2>📝 API Usage Examples</h2>

<h3>Create a Slot (Teacher)</h3>
<pre>
curl -X POST http://localhost:5050/api/slots \
  -H "Content-Type: application/json" \
  -d '{
    "slotDate": "2026-05-20",
    "startTime": "10:00"
  }'
</pre>

<h4>Response:</h4>
<pre>
{
  "success": true,
  "slot": {
    "teacherName": "John Teacher",
    "slotDate": "2026-05-20",
    "startTime": "10:00",
    "endTime": "10:15",
    "status": "available",
    "bookedBy": null,
    "_id": "65f8a2b1c5e0f72a3f8e1a2b"
  }
}
</pre>

<h3>Get All Available Slots (Student View)</h3>
<pre>
curl -X GET http://localhost:5050/api/slots/available
</pre>

<h4>Response:</h4>
<pre>
{
  "success": true,
  "slots": [
    {
      "_id": "65f8a2b1c5e0f72a3f8e1a2b",
      "teacherName": "John Teacher",
      "slotDate": "2026-05-20",
      "startTime": "10:00",
      "endTime": "10:15",
      "status": "available"
    }
  ]
}
</pre>

<h3>Book a Slot (Student)</h3>
<pre>
curl -X PATCH http://localhost:5050/api/slots/65f8a2b1c5e0f72a3f8e1a2b/book \
  -H "Content-Type: application/json" \
  -d '{
    "studentName": "Emma Watson"
  }'
</pre>

<h4>Response:</h4>
<pre>
{
  "success": true,
  "slot": {
    "_id": "65f8a2b1c5e0f72a3f8e1a2b",
    "status": "booked",
    "bookedBy": "Emma Watson"
  },
  "message": "Slot booked successfully"
}
</pre>

<h3>Get All Slots (Teacher Dashboard)</h3>
<pre>
curl -X GET http://localhost:5050/api/slots
</pre>

<h4>Response:</h4>
<pre>
{
  "success": true,
  "teacherName": "John Teacher",
  "totalSlots": 5,
  "slots": [...]
}
</pre>

<hr>

<h2>🧠 Slot Conflict Prevention (Core Logic)</h2>

<p>The system prevents overlapping slots using this algorithm in <code>taskController.js</code>:</p>

<pre>
// Convert time to minutes (e.g., "10:00" = 600)
const toMinutes = (time) => {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
};

// Calculate end time (start + 15 minutes)
const endMinutes = toMinutes(startTime) + 15;

// Check against existing slots for same date
const hasOverlap = existingSlots.some((slot) => {
  const existingStart = toMinutes(slot.startTime);
  const existingEnd = toMinutes(slot.endTime);
  return newStart < existingEnd && existingStart < newEnd;
});

if (hasOverlap) {
  return res.status(400).json({ message: "Slot overlaps with an existing slot" });
}
</pre>

<p><strong>Additional Validations:</strong></p>
<ul>
  <li>❌ <strong>Past time slots:</strong> <code>if (slotStart &lt;= new Date()) → rejected</code></li>
  <li>✅ <strong>End time validation:</strong> Ensures end time doesn't exceed 24:00</li>
  <li>✅ <strong>Database index:</strong> Unique compound index on <code>{ slotDate: 1, startTime: 1 }</code></li>
</ul>

<hr>

<h2>✨ Bonus Features Implemented</h2>

<ul>
  <li>✅ <strong>Backend API Integration</strong> – Production-ready REST API (beyond local storage)</li>
  <li>✅ <strong>JWT Authentication</strong> – User registration, login, and protected routes</li>
  <li>✅ <strong>Rate Limiting & Security</strong> – Helmet, HPP, express-rate-limit, CORS</li>
  <li>✅ <strong>Live Deployment on Railway</strong> – Global access via HTTPS</li>
  <li>✅ <strong>Teacher Metadata</strong> – Teacher name + total slots exposed via API</li>
  <li>✅ <strong>Clean MVC Pattern</strong> – Maintainable, scalable, and well-structured code</li>
  <li>✅ <strong>Email Integration Ready</strong> – Nodemailer configured (bonus)</li>
</ul>

<hr>

<h2>🌐 Frontend Integration Example (React)</h2>

<pre>
import axios from 'axios';

const API = axios.create({
  baseURL: 'https://mini-class-scheduling-and-dashboard-system-production.up.railway.app'
});

// Fetch available slots for student view
const fetchAvailableSlots = async () => {
  const res = await API.get('/api/slots/available');
  return res.data.slots;
};

// Book a slot
const bookSlot = async (slotId, studentName) => {
  const res = await API.patch(`/api/slots/${slotId}/book`, { studentName });
  return res.data;
};

// Create slot (Teacher only)
const createSlot = async (slotDate, startTime) => {
  const res = await API.post('/api/slots', { slotDate, startTime });
  return res.data;
};

// Get all slots with teacher info
const getAllSlots = async () => {
  const res = await API.get('/api/slots');
  return res.data; // { teacherName, totalSlots, slots }
};
</pre>

<hr>

<h2>📖 Teacher & Student Walkthrough</h2>

<table>
  <thead>
    <tr>
      <th>Step</th>
      <th>Actor</th>
      <th>Action</th>
      <th>Result</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1</td>
      <td>👩‍🏫 Teacher</td>
      <td>Creates slot "2026-05-20 09:00"</td>
      <td>End time = 09:15, status = available</td>
    </tr>
    <tr>
      <td>2</td>
      <td>👩‍🏫 Teacher</td>
      <td>Creates slot "2026-05-20 09:15"</td>
      <td>✅ Allowed (back-to-back, no overlap)</td>
    </tr>
    <tr>
      <td>3</td>
      <td>👩‍🏫 Teacher</td>
      <td>Creates slot "2026-05-20 09:05"</td>
      <td>❌ Blocked with error: "Slot overlaps"</td>
    </tr>
    <tr>
      <td>4</td>
      <td>👩‍🎓 Student</td>
      <td>Views available slots</td>
      <td>Sees both available slots (09:00 and 09:15)</td>
    </tr>
    <tr>
      <td>5</td>
      <td>👩‍🎓 Student</td>
      <td>Books 09:00 slot with name "Sophia"</td>
      <td>Slot status becomes "booked", bookedBy = "Sophia"</td>
    </tr>
    <tr>
      <td>6</td>
      <td>👩‍🎓 Student</td>
      <td>Views available slots again</td>
      <td>Only 09:15 slot appears (09:00 no longer available)</td>
    </tr>
  </tbody>
</table>

<hr>

<h2>⚠️ Important Security Notes</h2>

<blockquote>
  <p><strong>⚠️ Warning:</strong> The following configurations contain default/example values and MUST be changed before deploying to production!</p>
</blockquote>

<ol>
  <li><strong>🔴 MongoDB Credentials:</strong> Update <code>MONGODB_CONNECTION</code> in <code>config.js</code> with your own secure connection string</li>
  <li><strong>🔴 JWT Secret:</strong> Change <code>JWT_SECRET</code> to a strong, unique secret key</li>
  <li><strong>🔴 Email Credentials:</strong> Update SMTP credentials in <code>emailUtility.js</code> with your own email service credentials</li>
  <li><strong>🔴 CORS Configuration:</strong> Update <code>origin</code> in CORS settings to your specific domain instead of <code>*</code></li>
  <li><strong>🟡 Environment Variables:</strong> Move all sensitive data to <code>.env</code> file and never commit it to version control</li>
  <li><strong>🟡 MongoDB Network Access:</strong> Configure IP whitelist in MongoDB Atlas (add 0.0.0.0/0 for development)</li>
</ol>

<hr>

<h2>🚀 Live Deployment (Railway)</h2>

<p>Your API is live and accessible globally:</p>

<p><strong>🌐 Base URL:</strong> <code>https://mini-class-scheduling-and-dashboard-system-production.up.railway.app</code></p>

<h3>Test the Live API:</h3>
<pre>
# Health check
curl https://mini-class-scheduling-and-dashboard-system-production.up.railway.app/

# Get all slots
curl https://mini-class-scheduling-and-dashboard-system-production.up.railway.app/api/slots

# Get available slots
curl https://mini-class-scheduling-and-dashboard-system-production.up.railway.app/api/slots/available
</pre>

<blockquote>
  <p>💡 <strong>Note:</strong> The API is hosted on Railway's free tier. It may take 30-50 seconds to wake up after inactivity (cold start).</p>
</blockquote>

<hr>

<h2>📦 Available Scripts</h2>

<table>
  <thead>
    <tr>
      <th>Script</th>
      <th>Command</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Development</td>
      <td><code>npm run dev</code></td>
      <td>Start development server with nodemon (auto-reload)</td>
    </tr>
    <tr>
      <td>Production</td>
      <td><code>npm start</code></td>
      <td>Run server in production mode</td>
    </tr>
  </tbody>
</table>

<hr>

<h2>🛡️ Environment Variables</h2>

<table>
  <thead>
    <tr>
      <th>Variable</th>
      <th>Default Value</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>MONGODB_CONNECTION</code></td>
      <td>-</td>
      <td>MongoDB Atlas connection string</td>
    </tr>
    <tr>
      <td><code>JWT_SECRET</code></td>
      <td>-</td>
      <td>Secret key for JWT signing</td>
    </tr>
    <tr>
      <td><code>JWT_EXPIRATION_TIME</code></td>
      <td>2592000 (30 days)</td>
      <td>Token expiration in seconds</td>
    </tr>
    <tr>
      <td><code>PORT</code></td>
      <td>5050</td>
      <td>Server port number</td>
    </tr>
    <tr>
      <td><code>MAX_JSON_SIZE</code></td>
      <td>80mb</td>
      <td>Maximum JSON body size</td>
    </tr>
    <tr>
      <td><code>REQUEST_LIMIT_TIME</code></td>
      <td>900000 (15 min)</td>
      <td>Rate limit time window (ms)</td>
    </tr>
    <tr>
      <td><code>REQUEST_LIMIT_NUMBER</code></td>
      <td>3600</td>
      <td>Max requests per time window</td>
    </tr>
  </tbody>
</table>

<hr>

<h2>📄 License</h2>

<p>This project is licensed under the <strong>ISC License</strong>.</p>

<h2>👤 Author</h2>

<p><strong>Md Tayyab</strong> – Backend Developer (Intern Candidate)</p>

<h2>📞 Support</h2>

<p>For support, please open an issue in the repository or contact the development team.</p>

<hr>

<p align="center">
  <strong>⭐ Don't forget to star this repository if you found it useful! ⭐</strong>
</p>

<p align="center">
  <sub>Built with ❤️ using Node.js, Express, MongoDB & Railway</sub>
</p>

<p align="center">
  <sub>📅 Date: April 2026 | 🎓 Internship Assignment Submission</sub>
</p>