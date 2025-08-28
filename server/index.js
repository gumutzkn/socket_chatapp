const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:5173", // Vite default port
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/dist')));

// Store connected users
const users = new Map();

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // Handle user joining
  socket.on('user_join', (username) => {
    users.set(socket.id, username);
    socket.broadcast.emit('user_joined', {
      username: username,
      message: `${username} joined the chat`,
      timestamp: new Date().toISOString()
    });
    
    // Send current users list to the new user
    socket.emit('users_list', Array.from(users.values()));
    
    // Broadcast updated users list to all
    io.emit('users_updated', Array.from(users.values()));
  });

  // Handle chat messages
  socket.on('chat_message', (data) => {
    const message = {
      username: users.get(socket.id) || 'Anonymous',
      message: data.message,
      timestamp: new Date().toISOString(),
      id: socket.id + Date.now()
    };
    
    io.emit('chat_message', message);
  });

  // Handle typing indicator
  socket.on('typing', (isTyping) => {
    socket.broadcast.emit('user_typing', {
      username: users.get(socket.id) || 'Anonymous',
      isTyping: isTyping
    });
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    const username = users.get(socket.id);
    if (username) {
      users.delete(socket.id);
      socket.broadcast.emit('user_left', {
        username: username,
        message: `${username} left the chat`,
        timestamp: new Date().toISOString()
      });
      
      // Broadcast updated users list
      io.emit('users_updated', Array.from(users.values()));
    }
    console.log('User disconnected:', socket.id);
  });
});

// API routes
app.get('/api/users', (req, res) => {
  res.json(Array.from(users.values()));
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Frontend will be available at http://localhost:5173`);
}); 