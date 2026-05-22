const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const flash = require('connect-flash');
const fileUpload = require('express-fileupload');
const cors = require('cors');
const fs = require('fs');
const expressLayouts = require("express-ejs-layouts");
const http = require("http");
const { Server } = require("socket.io");

// Load env
dotenv.config();

// Init app
const app = express();

// Create server
const server = http.createServer(app);

// Socket.IO
const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

// Import database config
const connectDB = require('./config/database');
const prisma = require('./config/prisma');
const { verifyCloudinary } = require('./config/cloudinary');

// Import routes (MongoDB — existing views)
const authRoutes = require('./routes/authRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const studentRoutes = require('./routes/studentRoutes');
const fileRoutes = require('./routes/fileRoutes');
const attendanceRoutes = require('./routes/attendenceRoutes');
const dashboardRoutes = require("./routes/dashboardRoutes");
const chatRoutes = require("./routes/chatRoutes");

// Import API routes
const apiV2Routes = require('./routes/apiV2Routes');       // MongoDB JSON API
const prismaRoutes = require('./routes/prismaRoutes');     // Prisma/PostgreSQL API
const uploadRoutes = require('./routes/uploadRoutes');     // Cloudinary uploads

// Connect to MongoDB
connectDB();

// Connect to PostgreSQL via Prisma
prisma.$connect()
    .then(() => console.log('\u2705 PostgreSQL Connected via Prisma'))
    .catch((err) => console.warn('\u26a0\ufe0f  PostgreSQL not connected:', err.message));

// Verify Cloudinary config
verifyCloudinary();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser(process.env.SESSION_SECRET));
app.use(fileUpload());
app.use(cors());

// Session
app.use(session({
    secret: process.env.SESSION_SECRET || 'edutrack_secret_key_2026',
    resave: false,
    saveUninitialized: false
}));

// Flash
app.use(flash());

// Global vars
app.use((req, res, next) => {
    res.locals.messages = req.flash();
    res.locals.user = req.user || null;
    next();
});

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Layouts
app.use(expressLayouts);
app.set("layout", "layout/main");

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/auth', authRoutes);
app.use('/teacher', teacherRoutes);
app.use('/student', studentRoutes);
app.use('/files', fileRoutes);
app.use('/attendance', attendanceRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/chat', chatRoutes);

// API routes
app.use('/api/v2', apiV2Routes);         // MongoDB JSON API
app.use('/api/prisma', prismaRoutes);    // Prisma/PostgreSQL API
app.use('/api/upload', uploadRoutes);    // Cloudinary uploads

// Health check endpoint
app.get('/health', async (req, res) => {
    const health = { status: 'ok', timestamp: new Date().toISOString(), uptime: process.uptime(), mongodb: 'connected' };
    try {
        await prisma.$queryRaw`SELECT 1`;
        health.postgresql = 'connected';
    } catch (e) {
        health.postgresql = 'disconnected';
    }
    res.json(health);
});

// Home route
app.get('/', (req, res) => {
    res.redirect('/auth/login');
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('404', { title: '404' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('500', { title: 'Error', error: err.message });
});

// Socket.IO connection
io.on("connection", (socket) => {
    console.log("🟢 User connected:", socket.id);

    socket.on("message", (data) => {
        console.log("📩 Message:", data);
        io.emit("message", data);
    });

    socket.on("disconnect", () => {
        console.log("🔴 User disconnected");
    });
});

// Start server
const PORT = process.env.PORT || 3000;

server.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📡 API v2 (MongoDB):  http://localhost:${PORT}/api/v2`);
    console.log(`📡 API Prisma (PG):   http://localhost:${PORT}/api/prisma`);
    console.log(`📤 Upload API:        http://localhost:${PORT}/api/upload`);
    console.log(`💚 Health Check:      http://localhost:${PORT}/health`);
});

// Graceful shutdown
const gracefulShutdown = async () => {
    console.log('\n🛑 Shutting down gracefully...');
    await prisma.$disconnect();
    process.exit(0);
};
process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);