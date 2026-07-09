import express from 'express';
import Enquiry from '../models/Enquiry.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const enquiry = new Enquiry(req.body);
    const createdEnquiry = await enquiry.save();
    res.status(201).json(createdEnquiry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', protect, admin, async (req, res) => {
  try {
    const enquiries = await Enquiry.find({});
    res.json(enquiries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
