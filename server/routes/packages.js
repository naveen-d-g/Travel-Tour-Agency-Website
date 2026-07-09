import express from 'express';
import Package from '../models/Package.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { search, destination, minPrice, maxPrice } = req.query;
    
    let query = {};
    if (search) query.title = { $regex: search, $options: 'i' };
    if (destination) query.destination = { $regex: destination, $options: 'i' };
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const packages = await Package.find(query);
    res.json(packages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (pkg) {
      res.json(pkg);
    } else {
      res.status(404).json({ message: 'Package not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', protect, admin, async (req, res) => {
  try {
    const { title, description, destination, price, duration, image, itinerary } = req.body;
    const pkg = new Package({ title, description, destination, price, duration, image, itinerary });
    const createdPackage = await pkg.save();
    res.status(201).json(createdPackage);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', protect, admin, async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (pkg) {
      pkg.title = req.body.title || pkg.title;
      pkg.description = req.body.description || pkg.description;
      pkg.destination = req.body.destination || pkg.destination;
      pkg.price = req.body.price || pkg.price;
      pkg.duration = req.body.duration || pkg.duration;
      pkg.image = req.body.image || pkg.image;
      pkg.itinerary = req.body.itinerary || pkg.itinerary;
      
      const updatedPackage = await pkg.save();
      res.json(updatedPackage);
    } else {
      res.status(404).json({ message: 'Package not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (pkg) {
      await pkg.deleteOne();
      res.json({ message: 'Package removed' });
    } else {
      res.status(404).json({ message: 'Package not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
