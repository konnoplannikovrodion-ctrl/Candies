// =============================================
// Маршруты торговой площадки
// =============================================
const express = require('express');
const router = express.Router();
const Listing = require('../models/Listing');
const Candy = require('../models/Candy');
const User = require('../models/User');
const InventoryItem = require('../models/InventoryItem');
const Transaction = require('../models/Transaction');
const Settings = require('../models/Settings');
const { isAuthenticated } = require('../middleware/auth');

// Страница торговой площадки
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const listings = await Listing.find({ status: 'active' })
      .populate('candyId')
      .populate('sellerId', 'username')
      .sort({ createdAt: -1 });

    const userInventory = await InventoryItem.find({ userId: req.user._id })
      .populate('candyId');

    // Получение истории цен для каждой конфеты
    const priceHistoryMap = {};
    for (const listing of listings) {
      if (listing.candyId && !priceHistoryMap[listing.candyId._id]) {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const history = await Transaction.aggregate([
          {
            $match: {
              candyId: listing.candyId._id,
              type: 'buy',
              createdAt: { $gte: sevenDaysAgo }
            }
          },
          {
            $group: {
              _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
              avgPrice: { $avg: '$amount' },
              minPrice: { $min: '$amount' },
              maxPrice: { $max: '$amount' },
              count: { $sum: 1 }
            }
          },
          { $sort: { _id: 1 } }
        ]);

        priceHistoryMap[listing.candyId._id] = history;
      }
    }

    res.render('market', {
      title: 'Торговая площадка',
      listings,
      userInventory,
      priceHistoryMap
    });
  } catch (err) {
    console.error('Ошибка площадки:', err);
    res.render('market', {
      title: 'Торговая площадка',
      listings: [],
      userInventory: [],
      priceHistoryMap: {}
    });
  }
});

// Выставление лота на продажу
router.post('/sell', isAuthenticated, async (req, res) => {
  try {
    const { candyId, price, quantity } = req.body;
    const sellQuantity = parseInt(quantity) || 1;
    const sellPrice = parseFloat(price);

    // Валидация
    if (!candyId || !sellPrice || sellPrice <= 0) {
      return res.json({ success: false, error: 'Некорректные данные' });
    }

    // Проверка минимальной цены
    const minPrice = await Settings.get('minMarketPrice', 0.01);
    if (sellPrice < minPrice) {
      return res.json({ 
        success: false, 
        error: `Минимальная цена: ${minPrice}` 
      });
    }

    // Проверка наличия в инвентаре
    const inventoryItem = await InventoryItem.findOne({
      userId: req.user._id,
      candyId: candyId
    });

    if (!inventoryItem || inventoryItem.quantity < sellQuantity) {
      return res.json({ 
        success: false, 
        error: 'Недостаточно предметов в инвентаре' 
      });
    }

    // Создание лота
    const listing = new Listing({
      candyId,
      sellerId: req.user._id,
      price: sellPrice,
      quantity: sellQuantity
    });

    await listing.save();

    // Уменьшение количества в инвентаре
    inventoryItem.quantity -= sellQuantity;
    if (inventoryItem.quantity <= 0) {
      await InventoryItem.deleteOne({ _id: inventoryItem._id });
    } else {
      await inventoryItem.save();
    }

    res.json({ success: true, listingId: listing._id });

  } catch (err) {
    console.error('Ошибка продажи:', err);
    res.status(500).json({ success: false, error: 'Ошибка сервера' });
  }
});

// Покупка лота
router.post('/buy/:listingId', isAuthenticated, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.listingId)
      .populate('candyId');

    if (!listing || listing.status !== 'active') {
      return res.json({ success: false, error: 'Лот не найден или уже продан' });
    }

    // Нельзя купить свой же лот
    if (listing.sellerId.toString() === req.user._id.toString()) {
      return res.json({ success: false, error: 'Нельзя купить свой собственный лот' });
    }

    const buyer = await User.findById(req.user._id);
    const seller = await User.findById(listing.sellerId);

    // Получение комиссии из настроек
    const commissionPercent = await Settings.get('commissionPercent', 5);
    const totalPrice = listing.price * listing.quantity;
    const fee = (totalPrice * commissionPercent) / 100;
    const sellerAmount = totalPrice - fee;

    // Проверка баланса
    if (buyer.balance < totalPrice) {
      return res.json({ 
        success: false, 
        error: 'Недостаточно средств на балансе' 
      });
    }

    // Проверка блокировки продавца
    if (seller.isBanned) {
      listing.status = 'cancelled';
      await listing.save();
      // Возвращаем предмет продавцу
      let sellerInv = await InventoryItem.findOne({
        userId: seller._id,
        candyId: listing.candyId._id
      });
      if (sellerInv) {
        sellerInv.quantity += listing.quantity;
      } else {
        sellerInv = new InventoryItem({
          userId: seller._id,
          candyId: listing.candyId._id,
          quantity: listing.quantity
        });
      }
      await sellerInv.save();
      return res.json({ success: false, error: 'Продавец заблокирован, сделка отменена' });
    }

    // Выполнение транзакции
    buyer.balance -= totalPrice;
    seller.balance += sellerAmount;

    // Добавление предмета покупателю
    let buyerInv = await InventoryItem.findOne({
      userId: buyer._id,
      candyId: listing.candyId._id
    });
    if (buyerInv) {
      buyerInv.quantity += listing.quantity;
    } else {
      buyerInv = new InventoryItem({
        userId: buyer._id,
        candyId: listing.candyId._id,
        quantity: listing.quantity
      });
    }

    // Обновление статуса лота
    listing.status = 'sold';

    // Создание транзакции
    const transaction = new```javascript
    // Создание транзакции
    const transaction = new Transaction({
      type: 'buy',
      fromUserId: buyer._id,
      toUserId: seller._id,
      candyId: listing.candyId._id,
      listingId: listing._id,
      amount: totalPrice,
      fee: fee,
      description: `Покупка ${listing.quantity}x ${listing.candyId.name}`
    });

    // Сохранение всех изменений
    await buyer.save();
    await seller.save();
    await buyerInv.save();
    await listing.save();
    await transaction.save();

    res.json({ 
      success: true, 
      message: `Куплено ${listing.quantity}x ${listing.candyId.name} за ${totalPrice} монет`
    });

  } catch (err) {
    console.error('Ошибка покупки:', err);
    res.status(500).json({ success: false, error: 'Ошибка сервера' });
  }
});

// Отмена своего лота
router.post('/cancel/:listingId', isAuthenticated, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.listingId);
    if (!listing || listing.sellerId.toString() !== req.user._id.toString()) {
      return res.json({ success: false, error: 'Лот не найден или не принадлежит вам' });
    }

    if (listing.status !== 'active') {
      return res.json({ success: false, error: 'Лот уже не активен' });
    }

    listing.status = 'cancelled';
    await listing.save();

    // Возврат предмета в инвентарь
    let inventoryItem = await InventoryItem.findOne({
      userId: req.user._id,
      candyId: listing.candyId
    });
    if (inventoryItem) {
      inventoryItem.quantity += listing.quantity;
    } else {
      inventoryItem = new InventoryItem({
        userId: req.user._id,
        candyId: listing.candyId,
        quantity: listing.quantity
      });
    }
    await inventoryItem.save();

    res.json({ success: true, message: 'Лот отменён, предметы возвращены' });

  } catch (err) {
    console.error('Ошибка отмены лота:', err);
    res.status(500).json({ success: false, error: 'Ошибка сервера' });
  }
});

module.exports = router;
