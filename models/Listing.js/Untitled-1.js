// =============================================
// Модель активного лота на торговой площадке
// =============================================
const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  candyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Candy',
    required: true
  },
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0.01
  },
  quantity: {
    type: Number,
    required: true,
    default: 1,
    min: 1
  },
  status: {
    type: String,
    enum: ['active', 'sold', 'cancelled'],
    default: 'active'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Listing', listingSchema);
