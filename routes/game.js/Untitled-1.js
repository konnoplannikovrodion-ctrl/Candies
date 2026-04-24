// =============================================
// Маршруты игрового процесса (кликер, дропы)
// =============================================
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Candy = require('../models/Candy');
const InventoryItem = require('../models/InventoryItem');
const { isAuthenticated } = require('../middleware/auth');

// Страница игры
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const candies = await Candy.find({ isActive: true });
    const inventory = await InventoryItem.find({ userId: req.user._id })
      .populate('candyId');

    res.render('game', {
      title: 'Игра - Конфеты',
      candies,
      inventory
    });
  } catch (err) {
    console.error('Ошибка загрузки игры:', err);
    res.render('game', {
      title: 'Игра - Конфеты',
      candies: [],
      inventory: []
    });
  }
});

// Обработка клика по конфете
router.post('/click', isAuthenticated, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.totalClicks += 1;
    await user.save();

    res.json({ 
      success: true, 
      totalClicks: user.totalClicks 
    });
  } catch (err) {
    console.error('Ошибка клика:', err);
    res.status(500).json({ 
      success: false, 
      error: 'Ошибка сервера' 
    });
  }
});

// Получение дропа
router.post('/drop', isAuthenticated, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const candies = await Candy.find({ isActive: true });

    if (candies.length === 0) {
      return res.json({ 
        success: false, 
        error: 'Нет доступных конфет для дропа' 
      });
    }

    // Выбор случайной конфеты с учётом весов
    const totalWeight = candies.reduce((sum, c) => sum + c.weight, 0);
    let random = Math.random() * totalWeight;
    let selectedCandy = null;

    for (const candy of candies) {
      random -= candy.weight;
      if (random <= 0) {
        selectedCandy = candy;
        break;
      }
    }

    if (!selectedCandy) {
      selectedCandy = candies[candies.length - 1];
    }

    // Проверка кулдауна
    const lastDropMap = user.lastDropTime || new Map();
    const lastDrop = lastDropMap.get(selectedCandy._id.toString());
    const cooldownMs = selectedCandy.dropCooldown * 60 * 60 * 1000;
    const now = new Date();

    if (lastDrop && (now - new Date(lastDrop)) < cooldownMs) {
      const remainingMs = cooldownMs - (now - new Date(lastDrop));
      const remainingHours = Math.ceil(remainingMs / (1000 * 60 * 60));
      return res.json({ 
        success: false, 
        error: `Подождите ещё ${remainingHours} ч. до следующего дропа "${selectedCandy.name}"`,
        cooldown: true
      });
    }

    // Обновление времени последнего дропа
    lastDropMap.set(selectedCandy._id.toString(), now);
    user.lastDropTime = lastDropMap;
    
    // Добавление предмета в инвентарь
    let inventoryItem = await InventoryItem.findOne({
      userId: user._id,
      candyId: selectedCandy._id
    });

    if (inventoryItem) {
      inventoryItem.quantity += 1;
    } else {
      inventoryItem = new InventoryItem({
        userId: user._id,
        candyId: selectedCandy._id,
        quantity: 1
      });
    }

    await inventoryItem.save();
    await user.save();

    res.json({
      success: true,
      candy: {
        name: selectedCandy.name,
        imageUrl: selectedCandy.imageUrl,
        rarity: selectedCandy.rarity
      },
      quantity: inventoryItem.quantity
    });

  } catch (err) {
    console.error('Ошибка дропа:', err);
    res.status(500).json({ 
      success: false, 
      error: 'Ошибка сервера' 
    });
  }
});

module.exports = router;
