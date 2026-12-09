# TripMate – AI-Powered Travel Planning Platform

TripMate is a MERN stack-based travel planning platform that helps users organize trips, collaborate with travel companions, manage itineraries, and discover destinations with the help of an AI-powered travel assistant.

The platform combines trip management and AI-based recommendations to make travel planning easier and more organized.

## ✨ Features

### 🔐 User Authentication
- User registration and login.
- Secure password hashing.
- Cookie-based authentication.
- Protected routes.

### ✈️ Trip Management
- Create and manage trips.
- Join trips using an invitation code.
- Invite travel companions.
- Delete trips or leave joined trips.
- View trip details, members, budget, and travel dates.

### 📅 Collaborative Itinerary
- Create daily travel itineraries.
- Add activities with dates, times, and costs.
- Edit and delete activities.
- Different permissions for trip leaders, planners, and viewers.

### 🤖 AI Travel Concierge
- AI-powered travel assistance using Groq.
- Get destination-based recommendations.
- Ask questions about attractions, restaurants, and activities.
- Receive recommendations based on locally stored destination data.
- Supports multiple destinations.

### 🌍 Supported Destinations
- Goa
- Manali
- Bali
- Switzerland
- Jaipur

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, HTTP-only Cookies, bcryptjs |
| AI Integration | Groq API |
| AI Model | GPT-OSS-20B |
| Routing | React Router |
| HTTP Client | Axios |
| Icons | Lucide React |
| Real-time Communication | Socket.IO |

## 📁 Project Structure

```text
TripMate/
│
├── client/
│   ├── public/
│   │   └── images/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── utils/
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── data/
│   │   └── destinations/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── server.js
│
└── .gitignore
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account or a local MongoDB instance
- Groq API key

### 1. Clone the Repository

```bash
git clone https://github.com/harshnmhatre143/TripMate.git
```

```bash
cd TripMate
```

### 2. Setup the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory.

Add your environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
```

Make sure the environment variable names match those used in your backend configuration.

Start the backend:

```bash
npm run dev
```

The backend should run at:

`http://localhost:5000`

### 3. Setup the Frontend

Open another terminal:

```bash
cd client
npm install
```

Start the frontend:

```bash
npm run dev
```

The frontend should run at:

`http://localhost:5173`

## 🔑 API Configuration

TripMate uses the Groq API for AI-powered travel assistance.

1. Create an account on [Groq Console](https://console.groq.com/).
2. Generate an API key.
3. Add the key to your backend `.env` file.

**Note:** Never commit your `.env` file or expose your API keys publicly.

## 🧪 Testing

The frontend has been checked using ESLint and a production build.

Run frontend linting:

```bash
cd client
npm run lint
```

Create a production build:

```bash
npm run build
```

## 🚀 Future Improvements

- Real-time collaboration enhancements.
- More destination data and recommendations.
- Weather information integration.
- Map-based destination exploration.

## 👨‍💻 Author

**Harsh Mhatre**

- GitHub: [@harshnmhatre143](https://github.com/harshnmhatre143)
- LinkedIn: [Harsh Mhatre](https://www.linkedin.com/in/harsh-mhatre-684812283/)
- Portfolio: [harshmhatre.vercel.app](https://harshmhatre.vercel.app/)

---

⭐ If you find this project interesting, consider giving it a star!

**Built with ❤️ using the MERN Stack and AI.**