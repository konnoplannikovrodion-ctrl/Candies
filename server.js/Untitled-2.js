// Раскомментировать для создания админа при первом запуске
async function createAdmin() {
  const User = require('./models/User');
  const admin = await User.findOne({ username: 'admin' });
  if (!admin) {
    await new User({
      username: 'admin21',
      email: 'admin@candies.ru',
      password: 'admin19123',
      isAdmin: true,
      balance: 10000
    }).save();
    console.log('✅ Админ создан: admin21 / admin19123');
  }
}
createAdmin();
