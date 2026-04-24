// =============================================
// Модель конфеты (предмета)
// =============================================
const mongoose = require('mongoose');

const candySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Название конфеты обязательно'],
    unique: true,
    trim: true
  },
  imageUrl: {
    type: String,
    required: [true, 'URL изображения обязателен'],
    default: '/images/candy-default.png'
  },
  rarity: {
    type: String,
    required: true,
    enum: ['обычная', 'необычная', 'редкая', 'эпическая', 'легендарная'],
    default: 'обычная'
  },
  weight: {
    type: Number,
    required: true,
    min: 1,
    default: 50
  },
  dropCooldown: {
    type: Number, // в часах
    required: true,
    min: 0.1,
    default: 3
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Виртуальное поле для цвета редкости
candySchema.virtual('rarityColor').get(function() {
  const colors = {
    'обычная': '#gray',
    'необычная': '#2ecc71',
    'редкая': '#3498db',
    'эпическая': '#9b59b6',
    'легендарная': '#f39c12'
  };
  return colors[this.rarity] || '#gray';
});

candySchema.set('toJSON', { virtuals: true });
candySchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Candy', candySchema);
