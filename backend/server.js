const app = require('./app');
const connectDB = require('./config/database');
const http = require('http');
const dotenv = require('dotenv');

dotenv.config();

const server = http.createServer(app);

const PORT = process.env.PORT || 4000;

// Connect to MongoDB
connectDB();

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  server.close(() => process.exit(1));
});
