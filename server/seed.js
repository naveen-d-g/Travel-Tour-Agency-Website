import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import Package from './models/Package.js';
import User from './models/User.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/travel_agency');
    console.log('Connected to MongoDB');

    // Clear existing
    await Package.deleteMany({});
    await User.deleteMany({ email: 'admin@anethix.com' }); // only clear the seed admin

    // Create Admin User
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    await User.create({
      name: 'Anethix Admin',
      email: 'admin@anethix.com',
      password: hashedPassword,
      role: 'admin'
    });
    console.log('Admin user created: admin@anethix.com / admin123');

    // Create Dummy Packages
    const packages = [
      {
        title: 'Bali Island Paradise',
        description: 'Experience the ultimate tropical getaway with pristine beaches, ancient temples, and vibrant culture.',
        destination: 'Bali, Indonesia',
        price: 1200,
        duration: 7,
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        itinerary: [
          { day: 1, description: 'Arrival in Denpasar & transfer to hotel' },
          { day: 2, description: 'Ubud cultural tour & rice terraces' },
          { day: 3, description: 'Snorkeling at Nusa Penida' }
        ]
      },
      {
        title: 'Swiss Alps Adventure',
        description: 'Breathtaking mountain views, world-class skiing, and charming alpine villages await you in Switzerland.',
        destination: 'Swiss Alps, Switzerland',
        price: 2500,
        duration: 5,
        image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        itinerary: [
          { day: 1, description: 'Arrival in Zurich & train to Zermatt' },
          { day: 2, description: 'Matterhorn view hike' },
          { day: 3, description: 'Glacier Express journey' }
        ]
      },
      {
        title: 'Tokyo City Explorer',
        description: 'Dive into the bustling metropolis of Tokyo, blending ultra-modern technology with traditional temples.',
        destination: 'Tokyo, Japan',
        price: 1800,
        duration: 6,
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        itinerary: [
          { day: 1, description: 'Arrival in Narita & hotel check-in' },
          { day: 2, description: 'Shibuya Crossing & Meiji Shrine' },
          { day: 3, description: 'Tsukiji Market & Asakusa Temple' }
        ]
      }
    ];

    await Package.insertMany(packages);
    console.log('Successfully seeded 3 packages!');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
