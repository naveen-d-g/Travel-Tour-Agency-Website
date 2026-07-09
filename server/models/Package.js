import mongoose from 'mongoose';

const packageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  destination: { type: String, required: true },
  price: { type: Number, required: true },
  duration: { type: Number, required: true }, // e.g., number of days
  image: { type: String }, // URL to image
  itinerary: [{ day: Number, description: String }]
}, { timestamps: true });

export default mongoose.model('Package', packageSchema);
