const fs = require('fs');
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const connectDB = require('./config/db');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173", // Frontend URL
        methods: ["GET", "POST"]
    }
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
fs.appendFileSync('debug.log', 'Loading auth route...\n');
app.use('/api/auth', require('./routes/auth'));
fs.appendFileSync('debug.log', 'Loading events route...\n');
app.use('/api/events', require('./routes/events'));
app.use('/api/bookings', require('./routes/bookings'));
fs.appendFileSync('debug.log', 'Routes loaded.\n');

app.get('/', (req, res) => {
    res.send('Event Management Dashboard API');
});

// Socket.io
io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Make io accessible in routes
app.set('io', io);

// Database Connection
connectDB();

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
