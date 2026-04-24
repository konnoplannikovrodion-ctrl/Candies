// =============================================
// Модель предмета в инвентаре
// =============================================
const mongoose = require('mongoose');

const inventoryItemSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  candyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Candy',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    default: 0,
    min: 0
  }
});

// Уникальный индекс: один пользователь - один тип конфеты
inventoryItemSchema.index({ userId: 1, candyId: 1 }, { unique: true });

module.exports = mongoose.model('InventoryItem', inventoryItemSchema);
