// =============================================
// Точка входа: Express + MongoDB + Socket.io
// =============================================
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const passport = require('passport');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const csrf = require('csurf');
const path = require('path');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Импорт маршрутов
const authRoutes = require('./routes/auth');
const mainRoutes = require('./routes/main');
const gameRoutes = require('./routes/game');
const marketRoutes = require('./routes/market');
const profileRoutes = require('./routes/profile');
const depositRoutes = require('./routes/deposit');
const adminRoutes = require('./routes/admin');

// Импорт конфигурации Passport
require('./config/passport')(passport);

// Подключение к MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB подключена'))
  .catch(err => console.error('❌ Ошибка MongoDB:', err));

// Настройка middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser(process.env.SESSION_SECRET));
app.use(express.static(path.join(__dirname, 'public')));

// Настройка сессий
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI,
    collectionName: 'sessions'
  }),
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7 // 7 дней
  }
}));

// Pass.js middleware
app.use(passport.initialize());
app.use(passport.session());

// CSRF защита (кроме API сокетов)
const csrfProtection = csrf({ cookie: true });
app.use(csrfProtection);

// Передача CSRF-токена во все шаблоны
app.use((req, res, next) => {
  res.locals.csrfToken = req.csrfToken();
  res.locals.currentUser = req.user || null;
  next();
});

// Настройка EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Маршруты
app.use('/', mainRoutes);
app.use('/auth', authRoutes);
app.use('/game', gameRoutes);
app.use('/market', marketRoutes);
app.use('/profile', profileRoutes);
app.use('/deposit', depositRoutes);
app.use('/admin', adminRoutes);

// Обработка 404
app.use((req, res) => {
  res.status(404).render('error', { 
    title: '404 - Страница не найдена',
    message: 'Запрашиваемая страница не существует.'
  });
});

// Обработка ошибок
app.use((err, req, res, next) => {
  if (err.code === 'EBADCSRFTOKEN') {
    return res.status(403).render('error', {
      title: 'Ошибка CSRF',
      message: 'Недействительный CSRF-токен. Обновите страницу.'
    });
  }
  console.error('❌ Ошибка сервера:', err);
  res.status(500).render('error', {
    title: '500 - Ошибка сервера',
    message: 'Произошла внутренняя ошибка сервера.'
  });
});

// =============================================
// Socket.io - онлайн-счётчик
// =============================================
let onlineCount = 0;

io.on('connection', (socket) => {
  onlineCount++;
  io.emit('online', onlineCount);
  console.log(`🔗 Сокет подключён. Онлайн: ${onlineCount}`);

  socket.on('disconnect', () => {
    onlineCount--;
    io.emit('online', onlineCount);
    console.log(`🔌 Сокет отключён. Онлайн: ${onlineCount}`);
  });
});

// Запуск сервера
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на порту ${PORT}`);
  console.log(`🌐 Откройте http://localhost:${PORT}`);
});

module.exports = { app, server, io };
