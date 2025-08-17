# MindSpace - Mental Health Companion

A comprehensive mental health platform with a beautiful frontend and robust backend API, designed to provide support, resources, and professional guidance for mental wellness.

## 🌟 Features

### Frontend (HTML/CSS/JavaScript)
- **Modern UI/UX** - Beautiful, responsive design with Tailwind CSS
- **User Authentication** - Login/Register modals with JWT integration
- **Daily Check-ins** - Mood, sleep, and stress tracking
- **Therapist Directory** - Find and book sessions with professionals
- **Live Chat Support** - 24/7 anonymous chat with counselors
- **Resource Library** - Educational content and coping strategies
- **Mobile Responsive** - Works perfectly on all devices

### Backend (Node.js/Express/MongoDB)
- **RESTful API** - Complete CRUD operations for all features
- **JWT Authentication** - Secure user authentication and authorization
- **MongoDB Database** - Scalable data storage with Mongoose ODM
- **Role-based Access** - User, Therapist, and Admin roles
- **Real-time Chat** - WebSocket-ready chat functionality
- **Analytics** - Check-in statistics and progress tracking

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Modern web browser

### Installation

1. **Clone or download the project**
   ```bash
   # If you have the files, you're ready to go!
   ```

2. **Set up the Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment**
   ```bash
   # Copy the example environment file
   cp env.example .env
   
   # Edit .env with your settings
   # Required variables:
   # - MONGO_URI=mongodb://localhost:27017/mental_health
   # - JWT_SECRET=your_secure_secret_here
   # - PORT=5000
   ```

4. **Start the Backend Server**
   ```bash
   # Option 1: Use the batch file (Windows)
   start-backend.bat
   
   # Option 2: Manual start
   cd backend
   npm run dev
   ```

5. **Open the Frontend**
   ```bash
   # Option 1: Use the batch file (Windows)
   start-frontend.bat
   
   # Option 2: Double-click Tailwind.html
   # Option 3: Open in browser manually
   ```

## 📁 Project Structure

```
MindSpace/
├── Tailwind.html              # Main frontend application
├── backend/                   # Backend API server
│   ├── controllers/          # API route handlers
│   ├── models/              # MongoDB schemas
│   ├── routes/              # API endpoints
│   ├── middleware/          # Authentication & validation
│   ├── config/              # Database configuration
│   ├── app.js              # Express app setup
│   ├── server.js           # Server entry point
│   └── package.json        # Dependencies
├── start-backend.bat        # Windows backend starter
├── start-frontend.bat       # Windows frontend starter
└── README.md               # This file
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - User login

### Daily Check-ins
- `POST /api/checkin` - Submit daily check-in
- `GET /api/checkin` - Get user's check-in history
- `GET /api/checkin/stats` - Get check-in analytics

### Chat Support
- `POST /api/chat/send` - Send a message
- `GET /api/chat/messages` - Get conversation messages
- `GET /api/chat/history` - Get chat history

### Therapists
- `GET /api/therapist` - Get all therapists
- `GET /api/therapist/:id` - Get specific therapist
- `POST /api/therapist/:id/book` - Book a session

### Resources
- `GET /api/resource` - Get all resources
- `GET /api/resource/:id` - Get specific resource
- `POST /api/resource` - Create resource (admin only)
- `PUT /api/resource/:id` - Update resource (admin only)
- `DELETE /api/resource/:id` - Delete resource (admin only)

## 🗄️ Database Models

### User
- Basic profile information
- Role-based permissions
- Secure password hashing

### CheckIn
- Daily mood tracking (1-3 scale)
- Sleep quality assessment
- Stress level monitoring
- Optional notes

### Message
- Chat functionality
- Support for different message types
- Timestamp tracking

### Therapist
- Professional information
- Specializations and expertise
- Availability status

### Resource
- Educational content
- Categories and tags
- Author attribution

## 🔐 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcrypt encryption for passwords
- **CORS Protection** - Cross-origin request security
- **Input Validation** - Request data sanitization
- **Error Handling** - Comprehensive error management

## 🎨 Frontend Features

- **Responsive Design** - Works on desktop, tablet, and mobile
- **Interactive Elements** - Hover effects and smooth transitions
- **Modal Dialogs** - Clean authentication forms
- **Real-time Updates** - Dynamic content loading
- **User Feedback** - Success/error notifications

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or local MongoDB
2. Configure environment variables
3. Deploy to Heroku, Vercel, or your preferred platform
4. Update frontend API_BASE_URL

### Frontend Deployment
1. Upload `Tailwind.html` to any web hosting service
2. Update the API_BASE_URL in the JavaScript
3. Ensure CORS is properly configured

## 🛠️ Development

### Adding New Features
1. Create new model in `backend/models/`
2. Add controller in `backend/controllers/`
3. Create routes in `backend/routes/`
4. Update frontend JavaScript
5. Test thoroughly

### Database Changes
1. Update model schemas
2. Run database migrations if needed
3. Update API endpoints
4. Test data flow

## 📊 Analytics & Monitoring

- Daily check-in tracking
- User engagement metrics
- Chat session analytics
- Resource access statistics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For technical support or questions:
- Check the documentation
- Review the code comments
- Test with the provided examples

## 🔮 Future Enhancements

- Real-time notifications
- Video therapy sessions
- Mobile app development
- AI-powered insights
- Community forums
- Crisis intervention tools

---

**MindSpace** - Your journey to mental wellness starts here. 🌟 