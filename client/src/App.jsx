import { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import './App.css';

function App() {
  const [socket, setSocket] = useState(null);
  const [username, setUsername] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [users, setUsers] = useState([]);
  const [typingUsers, setTypingUsers] = useState(new Set());
  const messagesEndRef = useRef(null);
  const [isTyping, setIsTyping] = useState(false);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    const newSocket = io('http://localhost:3000');
    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on('chat_message', (message) => {
      setMessages((prev) => [...prev, message]);
    });

    socket.on('user_joined', (data) => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          username: 'System',
          message: data.message,
          timestamp: data.timestamp,
          isSystem: true,
        },
      ]);
    });

    socket.on('user_left', (data) => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          username: 'System',
          message: data.message,
          timestamp: data.timestamp,
          isSystem: true,
        },
      ]);
    });

    socket.on('users_updated', (usersList) => {
      setUsers(usersList);
    });

    socket.on('user_typing', (data) => {
      if (data.isTyping) {
        setTypingUsers((prev) => new Set(prev).add(data.username));
      } else {
        setTypingUsers((prev) => {
          const newSet = new Set(prev);
          newSet.delete(data.username);
          return newSet;
        });
      }
    });

    return () => {
      socket.off('chat_message');
      socket.off('user_joined');
      socket.off('user_left');
      socket.off('users_updated');
      socket.off('user_typing');
    };
  }, [socket]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim()) {
      socket.emit('user_join', username.trim());
      setIsLoggedIn(true);
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() && socket) {
      socket.emit('chat_message', { message: newMessage.trim() });
      setNewMessage('');
      setIsTyping(false);
      socket.emit('typing', false);
    }
  };

  const handleTyping = (e) => {
    setNewMessage(e.target.value);

    if (!isTyping) {
      setIsTyping(true);
      socket.emit('typing', true);
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
      socket.emit('typing', false);
    }, 1000);
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!isLoggedIn) {
    return (
      <div className='login-container'>
        <div className='login-box'>
          <h1>💬 Chat Uygulaması</h1>
          <form onSubmit={handleLogin}>
            <input
              type='text'
              placeholder='Kullanıcı adınızı girin...'
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <button type='submit'>Giriş Yap</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className='chat-container'>
      <div className='chat-header'>
        <h1>💬 Chat Uygulaması</h1>
        <div className='user-info'>
          <span>👤 {username}</span>
          <span className='online-users'>🟢 {users.length} online</span>
        </div>
      </div>

      <div className='chat-main'>
        <div className='users-sidebar'>
          <h3>👥 Kullanıcılar</h3>
          <div className='users-list'>
            {users.map((user, index) => (
              <div key={index} className='user-item'>
                <span className='user-avatar'>👤</span>
                <span className='user-name'>{user}</span>
                {typingUsers.has(user) && (
                  <span className='typing-indicator'>yazıyor...</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className='chat-content'>
          <div className='messages-container'>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`message ${
                  message.username === username ? 'own-message' : ''
                } ${message.isSystem ? 'system-message' : ''}`}
              >
                {!message.isSystem && (
                  <div className='message-header'>
                    <span className='message-username'>{message.username}</span>
                    <span className='message-time'>
                      {formatTime(message.timestamp)}
                    </span>
                  </div>
                )}
                <div className='message-content'>{message.message}</div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className='message-input-form'>
            <input
              type='text'
              placeholder='Mesajınızı yazın...'
              value={newMessage}
              onChange={handleTyping}
              className='message-input'
            />
            <button type='submit' className='send-button'>
              📤
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
