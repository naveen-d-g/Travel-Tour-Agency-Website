# Anethix Labs Internship Project #12: Travel & Tour Agency Website

This is a modern, responsive full-stack web application built for a Travel & Tour Agency. It features a complete booking experience, authentication, an admin dashboard, and modern UI/UX design principles.

## 🚀 Tech Stack
- **Frontend**: React (Vite), React Router, Context API, Vanilla CSS with Glassmorphism
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs

## 📦 Features Implemented
### Customer Side
- Dynamic Home, About, and Contact pages
- Browse and Search Tour Packages (with filters)
- View Destination Details and submit Booking Requests
- Customer Registration & Login (JWT)
- (Bonus) Dark Mode Aesthetics via CSS variables
- (Bonus) Mock Payment integration

### Admin Side
- Protected Admin Routes
- CRUD operations for Tour Packages, Blogs, and Bookings
- View Customer Enquiries
- (Bonus) Mock Email Confirmations (Console output)

## 🗄️ Database Schema
The application uses the following MongoDB collections:

1. **Users**: `name` (String), `email` (String, Unique), `password` (String, Hashed), `role` ('customer' | 'admin')
2. **Packages**: `title` (String), `description` (String), `destination` (String), `price` (Number), `duration` (Number), `image` (URL), `itinerary` (Array)
3. **Bookings**: `user` (ObjectId), `package` (ObjectId), `travelDate` (Date), `travelers` (Number), `status` ('Pending', 'Confirmed', 'Cancelled'), `totalPrice` (Number)
4. **Reviews**: `user` (ObjectId), `package` (ObjectId), `rating` (1-5), `comment` (String)
5. **Blogs**: `title`, `content`, `author`, `image`
6. **Enquiries**: `name`, `email`, `subject`, `message`

## 🔌 API Documentation

### Auth Routes (`/api/auth`)
- `POST /register`: Register a new user
- `POST /login`: Authenticate and get JWT token

### Package Routes (`/api/packages`)
- `GET /`: Get all packages (Supports query filters: `?search=X&destination=Y&minPrice=Z`)
- `GET /:id`: Get a specific package
- `POST /`: Create package (Admin only)
- `PUT /:id`: Update package (Admin only)
- `DELETE /:id`: Delete package (Admin only)

### Booking Routes (`/api/bookings`)
- `POST /`: Create a booking (Requires Auth)
- `GET /mybookings`: Get logged-in user's bookings (Requires Auth)
- `GET /`: Get all bookings (Admin only)
- `PUT /:id/status`: Update booking status (Admin only)
### Payment Routes (`/api/payments`)
- `POST /process`: Mock payment processor

## 💻 Installation & Setup (How to Run)
To run this full-stack application, you must run the Backend and Frontend simultaneously in **two separate terminal windows**.

### 1️⃣ Start the Backend Server
Open your first terminal window, navigate into the project folder, and run:
```bash
cd server
npm install
npm run dev
```
*(Note: Make sure you have created a `.env` file inside the `server` folder using the `server/.env.example` template).*

### 2️⃣ Start the Frontend Client
Open a **new, second terminal window**, navigate into the project folder, and run:
```bash
cd client
npm install
npm run dev
```
*(Once it starts, Vite will give you a local URL like `http://localhost:5173`. Ctrl+Click it to open the website in your browser!)*
