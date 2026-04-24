// =============================================
// Конфигурация Passport.js (Local Strategy)
// =============================================
const LocalStrategy = require('passport-local').Strategy;
const User = require('../models/User');
const bcrypt = require('bcryptjs');

module.exports = function(passport) {
  passport.use(
    new LocalStrategy(
      { usernameField: 'username' },
      async (username, password, done) => {
        try {
          // Поиск пользователя по никнейму
          const user = await User.findOne({ username });
          if (!user) {
            return done(null, false, { message: 'Неверный никнейм или пароль' });
          }

          // Проверка блокировки
          if (user.isBanned) {
            return done(null, false, { message: 'Ваш аккаунт заблокирован' });
          }

          // Сравнение паролей
          const isMatch = await bcrypt.compare(password, user.password);
          if (!isMatch) {
            return done(null, false, { message: 'Неверный никнейм или пароль' });
          }

          return done(null, user);
        } catch (err) {
          console.error('Ошибка аутентификации:', err);
          return done(err);
        }
      }
    )
  );

  // Сериализация пользователя в сессию
  passport.serializeUser((user, done) => {
    done(null, user.id);
  });

  // Десериализация пользователя из сессии
  passport.deserializeUser(async (id, done) => {
    try {
      const user = await User.findById(id).select('-password');
      done(null, user);
    } catch (err) {
      done(err);
    }
  });
};
