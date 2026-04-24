// =============================================
// Маршруты пополнения баланса
// =============================================
const express = require('express');
const router = express.Router();
const DepositRequest = require('../models/DepositRequest');
const Settings = require('../models/Settings');
const { isAuthenticated } = require('../middleware/auth');

// Страница пополнения
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const bankCardNumber = await Settings.get('bankCardNumber', '0000 0000 0000 0000');
    const bankName = await Settings.get('bankName', 'Банк');
    const bankHolder = await Settings.get('bankHolder', 'Иванов И.И.');

    const myRequests = await DepositRequest.find({ userId: req.user._id })
      .sort({ createdAt: -1 });

    res.render('deposit', {
      title: 'Пополнение счёта',
      bankCardNumber,
      bankName,
      bankHolder,
      myRequests
    });
  } catch (err) {
    console.error('Ошибка страницы пополнения:', err);
    res.render('deposit', {
      title: 'Пополнение счёта',
      bankCardNumber: '0000 0000 0000 0000',
      bankName: 'Банк',
      bankHolder: 'Иванов И.И.',
      myRequests: []
    });
  }
});

// Создание заявки на пополнение
router.post('/', isAuthenticated, async (req, res) => {
  try {
    const { amount, transactionRef } = req.body;
    const depositAmount = parseFloat(amount);

    if (!depositAmount || depositAmount < 1) {
      return res.json({ 
        success: false, 
        error: 'Минимальная сумма пополнения: 1 монета' 
      });
    }

    if (!transactionRef || transactionRef.trim().length < 3) {
      return res.json({ 
        success: false, 
        error: 'Укажите номер транзакции или комментарий' 
      });
    }

    const depositRequest = new DepositRequest({
      userId: req.user._id,
      amount: depositAmount,
      transactionRef: transactionRef.trim()
    });

    await depositRequest.save();

    res.json({ 
      success: true, 
      message: 'Заявка отправлена на рассмотрение администратору' 
    });

  } catch (err) {
    console.error('Ошибка создания заявки:', err);
    res.status(500).json({ 
      success: false, 
      error: 'Ошибка сервера' 
    });
  }
});

module.exports = router;
