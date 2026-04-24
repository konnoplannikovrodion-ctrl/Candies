// =============================================
// Главная страница и общие маршруты
// =============================================
const express = require('express');
const router = express.Router();
const Settings = require('../models/Settings');

// Главная страница
router.get('/', async (req, res) => {
  try {
    const siteTitle = await Settings.get('siteTitle', 'Конфеты - Idle Кликер');
    const mainPageText = await Settings.get('mainPageText', 'Кликай по конфетам, собирай коллекцию, торгуй на площадке!');
    const mainPageImage = await Settings.get('mainPageImage', '/images/candy-hero.png');

    res.render('index', {
      title: siteTitle,
      siteTitle,
      mainPageText,
      mainPageImage,
      user: req.user || null
    });
  } catch (err) {
    console.error('Ошибка главной:', err);
    res.render('index', {
      title: 'Конфеты - Idle Кликер',
      siteTitle: 'Конфеты - Idle Кликер',
      mainPageText: 'Кликай по конфетам, собирай коллекцию, торгуй на площадке!',
      mainPageImage: '/images/candy-hero.png',
      user: req.user || null
    });
  }
});

module.exports = router;
