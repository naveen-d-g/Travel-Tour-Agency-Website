import express from 'express';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Mock Payment Endpoint
router.post('/process', protect, async (req, res) => {
  try {
    const { amount, paymentMethod } = req.body;
    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate 95% success rate
    if (Math.random() > 0.05) {
      res.json({ success: true, transactionId: 'MOCK_TXN_' + Date.now(), message: 'Payment processed successfully' });
    } else {
      res.status(400).json({ success: false, message: 'Payment failed due to mock bank rejection' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
