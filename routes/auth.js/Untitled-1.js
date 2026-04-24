// =============================================
// Маршруты аутентификации
// =============================================
const express = require('express');
const router = express.Router();
const passport = require('passport');
const User = require('../models/User');
const { isNotAuthenticated } = require('../middleware/auth');

// Страница входа
router.get('/login', isNotAuthenticated, (req, res) => {
  res.render('login', { 
    title: 'Вход',
    error: req.flash ? req.flash('error') : null
  });
});

// Обработка входа
router.post('/login', isNotAuthenticated, (req, res, next) => {
  passport.authenticate('local', {
    successRedirect: '/game',
    failureRedirect: '/auth/login',
    failureFlash: true
  })(req, res, next);
});

// Страница регистрации
router.get('/register', isNotAuthenticated, (req, res) => {
  res.render('register', { 
    title: 'Регистрация',
    error: null
  });
});

// Обработка регистрации
router.post('/register', isNotAuthenticated, async (req, res) => {
  try {
    const { username, email, password, password2 } = req.body;

    // Валидация
    const errors = [];
    if (!username || !email || !password || !password2) {
      errors.push('Заполните все поля');
    }
    if (password !== password2) {
      errors.push('Пароли не совпадают');
    }
    if (password && password.length < 6) {
      errors.push('Пароль должен быть минимум 6 символов');
    }

    // Проверка уникальности
    const existingUser = await User.findOne({ 
      $or: [{ username }, { email }] 
    });
    if (existingUser) {
      if (existingUser.username === username) {
        errors.push('Этот никнейм уже занят');
      }
      if (existingUser.email === email) {
        errors.push('Этот email уже зарегистрирован');
      }
    }

    if (errors.length > 0) {
      return res.render('register', {
        title: 'Регистрация',
        error: errors.join('. ')
      });
    }

    // Создание пользователя
    const newUser = new User({ username, email, password });
    await newUser.save();

    // Автоматический вход после регистрации
    req.login(newUser, (err) => {
      if (err) {
        console.error('Ошибка после регистрации:', err);
        return res.redirect('/auth/login');
      }
      res.redirect('/game');
    });

  } catch (err) {
    console.error('Ошибка регистрации:', err);
    res.render('register', {
      title: 'Регистрация',
      error: 'Ошибка сервера. Попробуйте позже.'
    });
  }
});

// Выход
router.get('/logout', (req, res) => {
  req.logout((err) => {
    if (err) console.error('Ошибка выхода:', err);
    res.redirect('/');
  });
});

module.exports = router;
