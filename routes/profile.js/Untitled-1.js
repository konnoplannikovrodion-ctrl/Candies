// =============================================
// Маршруты профиля пользователя
// =============================================
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const InventoryItem = require('../models/InventoryItem');
const Transaction = require('../models/Transaction');
const { isAuthenticated } = require('../middleware/auth');

// Страница профиля
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const inventoryCount = await InventoryItem.countDocuments({ 
      userId: req.user._id 
    });
    
    const totalItems = await InventoryItem.aggregate([
      { $match: { userId: req.user._id } },
      { $group: { _id: null, total: { $sum: '$quantity' } } }
    ]);

    const recentTransactions = await Transaction.find({
      $or: [
        { fromUserId: req.user._id },
        { toUserId: req.user._id }
      ]
    })
    .sort({ createdAt: -1 })
    .limit(20)
    .populate('candyId', 'name imageUrl');

    res.render('profile', {
      title: 'Мой профиль',
      user: req.user,
      inventoryCount,
      totalItems: totalItems.length > 0 ? totalItems[0].total : 0,
      recentTransactions
    });
  } catch (err) {
    console.error('Ошибка профиля:', err);
    res.render('profile', {
      title: 'Мой профиль',
      user: req.user,
      inventoryCount: 0,
      totalItems: 0,
      recentTransactions: []
    });
  }
});

// Страница инвентаря
router.get('/inventory', isAuthenticated, async (req, res) => {
  try {
    const { rarity, search } = req.query;
    let query = { userId: req.user._id };

    const inventoryItems = await InventoryItem.find(query)
      .populate('candyId')
      .sort({ 'candyId.rarity': 1 });

    // Фильтрация по редкости
    let filteredItems = inventoryItems;
    if (rarity && rarity !== 'all') {
      filteredItems = filteredItems.filter(item => 
        item.candyId && item.candyId.rarity === rarity
      );
    }
    if (search) {
      filteredItems = filteredItems.filter(item =>
        item.candyId && item.candyId.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    res.render('inventory', {
      title: 'Хранилище',
      inventoryItems: filteredItems,
      currentRarity: rarity || 'all',
      searchQuery: search || ''
    });
  } catch (err) {
    console.error('Ошибка инвентаря:', err);
    res.render('inventory', {
      title: 'Хранилище',
      inventoryItems: [],
      currentRarity: 'all',
      searchQuery: ''
    });
  }
});

module.exports = router;
