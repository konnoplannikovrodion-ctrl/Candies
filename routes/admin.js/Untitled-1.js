// =============================================
// Маршруты админ-панели
// =============================================
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Candy = require('../models/Candy');
const Listing = require('../models/Listing');
const Transaction = require('../models/Transaction');
const DepositRequest = require('../models/DepositRequest');
const Settings = require('../models/Settings');
const { isAdmin } = require('../middleware/auth');

// Все админские маршруты защищены middleware isAdmin
router.use(isAdmin);

// Главная админки
router.get('/', async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const candyCount = await Candy.countDocuments();
    const activeListings = await Listing.countDocuments({ status: 'active' });
    const pendingDeposits = await DepositRequest.countDocuments({ status: 'pending' });
    const totalTransactions = await Transaction.countDocuments();

    res.render('admin/dashboard', {
      title: 'Админ-панель',
      userCount,
      candyCount,
      activeListings,
      pendingDeposits,
      totalTransactions
    });
  } catch (err) {
    console.error('Ошибка админ-панели:', err);
    res.render('admin/dashboard', {
      title: 'Админ-панель',
      userCount: 0,
      candyCount: 0,
      activeListings: 0,
      pendingDeposits: 0,
      totalTransactions: 0
    });
  }
});

// Управление пользователями
router.get('/users', async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};
    if (search) {
      query = {
        $or: [
          { username: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ]
      };
    }
    const users = await User.find(query).sort({ createdAt: -1 });
    res.render('admin/users', { title: 'Управление пользователями', users, search: search || '' });
  } catch (err) {
    console.error('Ошибка списка пользователей:', err);
    res.render('admin/users', { title: 'Управление пользователями', users: [], search: '' });
  }
});

// Редактирование пользователя (баланс, бан)
router.post('/users/:id/edit', async (req, res) => {
  try {
    const { balance, isBanned, isAdmin } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.json({ success: false, error: 'Пользователь не найден' });
    }

    if (balance !== undefined) {
      user.balance = parseFloat(balance) || 0;
    }
    if (isBanned !== undefined) {
      user.isBanned = isBanned === 'true';
    }
    if (isAdmin !== undefined) {
      user.isAdmin = isAdmin === 'true';
    }

    await user.save();
    res.json({ success: true, message: 'Пользователь обновлён' });
  } catch (err) {
    console.error('Ошибка редактирования пользователя:', err);
    res.status(500).json({ success: false, error: 'Ошибка сервера' });
  }
});

// Управление конфетами
router.get('/candies', async (req, res) => {
  try {
    const candies = await Candy.find().sort({ rarity: 1, name: 1 });
    res.render('admin/candies', { title: 'Управление конфетами', candies });
  } catch (err) {
    console.error('Ошибка списка конфет:', err);
    res.render('admin/candies', { title: 'Управление конфетами', candies: [] });
  }
});

// Создание новой конфеты
router.post('/candies', async (req, res) => {
  try {
    const { name, imageUrl, rarity, weight, dropCooldown } = req.body;
    
    const candy = new Candy({
      name,
      imageUrl: imageUrl || '/images/candy-default.png',
      rarity,
      weight: parseInt(weight) || 50,
      dropCooldown: parseFloat(dropCooldown) || 3
    });

    await candy.save();
    res.json({ success: true, message: 'Конфета создана' });
  } catch (err) {
    console.error('Ошибка создания конфеты:', err);
    res.status(500).json({ success: false, error: err.message || 'Ошибка сервера' });
  }
});

// Редактирование конфеты
router.post('/candies/:id/edit', async (req, res) => {
  try {
    const { name, imageUrl, rarity, weight, dropCooldown, isActive } = req.body;
    const candy = await Candy.findById(req.params.id);
    if (!candy) {
      return res.json({ success: false, error: 'Конфета не найдена' });
    }

    if (name) candy.name = name;
    if (imageUrl) candy.imageUrl = imageUrl;
    if (rarity) candy.rarity = rarity;
    if (weight) candy.weight = parseInt(weight);
    if (dropCooldown) candy.dropCooldown = parseFloat(dropCooldown);
    if (isActive !== undefined) candy.isActive = isActive === 'true';

    await candy.save();
    res.json({ success: true, message: 'Конфета обновлена' });
  } catch (err) {
    console.error('Ошибка редактирования конфеты:', err);
    res.status(500).json({ success: false, error: err.message || 'Ошибка сервера' });
  }
});

// Настройки сайта
router.get('/settings', async (req, res) => {
  try {
    const settings = {};
    const allSettings = await Settings.find();
    allSettings.forEach(s => { settings[s.key] = s.value; });

    res.render('admin/settings', {
      title: 'Настройки сайта',
      settings
    });
  } catch (err) {
    console.error('Ошибка настроек:', err);
    res.render('admin/settings', { title: 'Настройки сайта', settings: {} });
  }
});

// Сохранение настроек
router.post('/settings', async (req, res) => {
  try {
    const allowedKeys = [
      'siteTitle', 'mainPageText', 'mainPageImage',
      'commissionPercent', 'minMarketPrice',
      'bankCardNumber', 'bankName', 'bankHolder'
    ];

    for (const key of allowedKeys) {
      if (req.body[key] !== undefined) {
        let value = req.body[key];
        if (['commissionPercent', 'minMarketPrice'].includes(key)) {
          value = parseFloat(value) || 0;
        }
        await Settings.set(key, value);
      }
    }

    res.json({ success: true, message: 'Настройки сохранены' });
  } catch (err) {
    console.error('Ошибка сохранения настроек:', err);
    res.status(500).json({ success: false, error: 'Ошибка сервера' });
  }
});

// Заявки на пополнение
router.get('/deposits', async (req, res) => {
  try {
    const deposits = await DepositRequest.find()
      .populate('userId', 'username email')
      .sort({ createdAt: -1 });
    res.render('admin/deposits', { title: 'Заявки на пополнение', deposits });
  } catch (err) {
    console.error('Ошибка заявок:', err);
    res.render('admin/deposits', { title: 'Заявки на пополнение', deposits: [] });
  }
});

// Обработка заявки на пополнение
router.post('/deposits/:id/process', async (req, res) => {
  try {
    const { action, adminComment } = req.body;
    const deposit = await DepositRequest.findById(req.params.id).populate('userId');
    if (!deposit || deposit.status !== 'pending') {
      return res.json({ success: false, error: 'Заявка не найдена или уже обработана' });
    }

    if (action === 'approve') {
      deposit.status = 'approved';
      deposit.userId.balance += deposit.amount;
      await deposit.userId.save();

      // Создание транзакции пополнения
      const transaction = new Transaction({
        type: 'deposit',
        toUserId: deposit.userId._id,
        amount: deposit.amount,
        description: `Пополнение баланса (заявка #${deposit._id})`
      });
      await transaction.save();
    } else {
      deposit.status = 'rejected';
    }

    deposit.adminComment = adminComment || '';
    deposit.processedBy = req.user._id;
    deposit.processedAt = new Date();
    await deposit.save();

    res.json({ success: true, message: 'Заявка обработана' });
  } catch (err) {
    console.error('Ошибка обработки заявки:', err);
    res.status(500).json({ success: false, error: 'Ошибка сервера' });
  }
});

// Все транзакции
router.get('/transactions', async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate('fromUserId', 'username')
      .populate('toUserId', 'username')
      .populate('candyId', 'name')
      .sort({ createdAt: -1 })
      .limit(100);

    res.render('admin/transactions', { title: 'Все транзакции', transactions });
  } catch (err) {
    console.error('Ошибка транзакций:', err);
    res.render('admin/transactions', { title: 'Все транзакции', transactions: [] });
  }
});

module.exports = router;
