import express from 'express';
import Review from '../models/Review.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, async (req, res) => {
  try {
    const { packageId, rating, comment } = req.body;
    const review = new Review({
      user: req.user._id,
      package: packageId,
      rating,
      comment
    });
    const createdReview = await review.save();
    res.status(201).json(createdReview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/package/:packageId', async (req, res) => {
  try {
    const reviews = await Review.find({ package: req.params.packageId }).populate('user', 'name');
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
