import mongoose from 'mongoose'

const drinkSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Назва напою обов\'язкова'],
    trim: true,
    maxlength: [100, 'Назва не може бути довшою за 100 символів'],
  },
  description: {
    type: String,
    default: '',
    trim: true,
  },
  price: {
    type: Number,
    required: [true, 'Ціна обов\'язкова'],
    min: [0, 'Ціна не може бути від\'ємною'],
  },
  category: {
    type: String,
    required: [true, 'Категорія обов\'язкова'],
    default: 'Кава',
  },
  available: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
})

export default mongoose.models.Drink || mongoose.model('Drink', drinkSchema)