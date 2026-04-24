// =============================================
// Middleware для проверки авторизации
// =============================================

// Проверка, что пользователь авторизован
function isAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  req.flash = req.flash || function() {};
  res.redirect('/auth/login');
}

// Проверка, что пользователь - администратор
function isAdmin(req, res, next) {
  if (req.isAuthenticated() && req.user && req.user.isAdmin) {
    return next();
  }
  if (req.isAuthenticated()) {
    req.flash = req.flash || function() {};
    return res.status(403).render('error', {
      title: '403 - Доступ запрещён',
      message: 'У вас нет прав администратора.'
    });
  }
  res.redirect('/auth/login');
}

// Проверка, что пользователь НЕ авторизован (для страниц входа/регистрации)
function isNotAuthenticated(req, res, next) {
  if (!req.isAuthenticated()) {
    return next();
  }
  res.redirect('/');
}

module.exports = { isAuthenticated, isAdmin, isNotAuthenticated };
