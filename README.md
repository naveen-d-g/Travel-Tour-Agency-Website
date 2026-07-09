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

## 💻 Installation & Setup
1. **Clone the repository**
2. **Setup Server**
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file in `server/` with:
   ```
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/travel_agency
   JWT_SECRET=your_jwt_secret
   ```
   Start the server: `npm run dev`

3. **Setup Client**
   ```bash
   cd client
   npm install
   npm run dev
   ```
