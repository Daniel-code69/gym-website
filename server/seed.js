require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Trainer = require('./models/Trainer');
const MembershipPlan = require('./models/MembershipPlan');
const Class = require('./models/Class');
const Booking = require('./models/Booking');
const Contact = require('./models/Contact');
const Gallery = require('./models/Gallery');
const Announcement = require('./models/Announcement');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected for seeding');
};

const seedData = async () => {
  const destroy = process.argv.includes('--destroy');

  if (destroy) {
    console.log('Destroying existing data...');
    await Promise.all([
      User.deleteMany({}),
      Trainer.deleteMany({}),
      MembershipPlan.deleteMany({}),
      Class.deleteMany({}),
      Booking.deleteMany({}),
      Contact.deleteMany({}),
      Gallery.deleteMany({}),
      Announcement.deleteMany({}),
    ]);
    console.log('All data destroyed.');
    process.exit(0);
  }

  console.log('Seeding database...');

  const existingUsers = await User.countDocuments();
  if (existingUsers > 0) {
    console.log('Database already seeded. Use --destroy flag to reseed.');
    process.exit(0);
  }

  const admin = await User.create({
    name: 'Admin',
    email: 'admin@ironforge.com',
    password: 'admin123',
    phone: '+1-555-0100',
    role: 'admin',
    gender: 'male',
    age: 35,
    membershipStatus: 'active',
  });
  console.log('Admin created: admin@ironforge.com / admin123');

  const user1 = await User.create({
    name: 'John Smith',
    email: 'john@example.com',
    password: 'password123',
    phone: '+1-555-0101',
    gender: 'male',
    age: 28,
    membershipStatus: 'active',
  });

  const user2 = await User.create({
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    password: 'password123',
    phone: '+1-555-0102',
    gender: 'female',
    age: 32,
    membershipStatus: 'pending',
  });

  const user3 = await User.create({
    name: 'Mike Williams',
    email: 'mike@example.com',
    password: 'password123',
    phone: '+1-555-0103',
    gender: 'male',
    age: 24,
    membershipStatus: 'none',
  });

  const trainers = await Trainer.create([
    {
      name: 'Alex Turner',
      specialization: 'Strength & Conditioning',
      experience: 8,
      description: 'Certified personal trainer specializing in strength training and athletic conditioning. Former competitive powerlifter with passion for helping others achieve their fitness goals.',
      image: 'trainer-1.jpg',
      socialLinks: {
        facebook: 'https://facebook.com/alex.turner',
        twitter: 'https://twitter.com/alexturner',
        instagram: 'https://instagram.com/alexturner',
        linkedin: 'https://linkedin.com/in/alexturner',
      },
    },
    {
      name: 'Emily Chen',
      specialization: 'Yoga & Flexibility',
      experience: 6,
      description: 'RYT-500 certified yoga instructor with expertise in Hatha, Vinyasa, and Yin yoga. Dedicated to helping students build flexibility, strength, and mindfulness.',
      image: 'trainer-2.jpg',
      socialLinks: {
        facebook: 'https://facebook.com/emily.chen',
        instagram: 'https://instagram.com/emilychen',
      },
    },
    {
      name: 'Marcus Rodriguez',
      specialization: 'HIIT & Cardio',
      experience: 10,
      description: 'High-energy fitness coach specializing in HIIT, bootcamp, and cardiovascular training. Known for challenging workouts that deliver results.',
      image: 'trainer-3.jpg',
      socialLinks: {
        twitter: 'https://twitter.com/marcusfit',
        instagram: 'https://instagram.com/marcusrodriguez',
      },
    },
    {
      name: 'Priya Sharma',
      specialization: 'Pilates & Barre',
      experience: 5,
      description: 'Certified Pilates and Barre instructor focused on core strength, posture correction, and low-impact high-intensity training.',
      image: 'trainer-4.jpg',
      socialLinks: {
        facebook: 'https://facebook.com/priya.sharma',
        linkedin: 'https://linkedin.com/in/priyasharma',
      },
    },
  ]);
  console.log(`${trainers.length} trainers created`);

  const plans = await MembershipPlan.create([
    {
      title: 'Starter Plan',
      duration: '1 Month',
      price: 29.99,
      benefits: [
        'Access to gym equipment',
        'Locker room access',
        'Basic fitness assessment',
        'One free personal training session',
      ],
      featured: false,
    },
    {
      title: 'Pro Plan',
      duration: '3 Months',
      price: 79.99,
      benefits: [
        'Unlimited gym access',
        'All group classes included',
        'Personalized workout plan',
        'Nutrition consultation',
        'Priority booking',
        '2 free personal training sessions',
      ],
      featured: true,
    },
    {
      title: 'Elite Plan',
      duration: '12 Months',
      price: 199.99,
      benefits: [
        'Everything in Pro Plan',
        'Unlimited personal training',
        'Spa & recovery access',
        'Monthly body composition analysis',
        'Exclusive member events',
        'Guest passes (4/month)',
        'Premium locker service',
      ],
      featured: false,
    },
  ]);
  console.log(`${plans.length} membership plans created`);

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const classes = [];
  const classData = [
    { title: 'Dawn Cardio Blast', start: '06:00', end: '07:00', cap: 25 },
    { title: 'Power Yoga Flow', start: '07:30', end: '08:30', cap: 20 },
    { title: 'Strength Foundations', start: '09:00', end: '10:00', cap: 15 },
    { title: 'HIIT Circuit', start: '10:30', end: '11:30', cap: 20 },
    { title: 'Midday Pilates', start: '12:00', end: '13:00', cap: 18 },
    { title: 'Boxing Fitness', start: '14:00', end: '15:00', cap: 16 },
    { title: 'Evening Yoga', start: '17:00', end: '18:00', cap: 22 },
    { title: 'Night HIIT', start: '18:30', end: '19:30', cap: 20 },
    { title: 'Saturday Bootcamp', start: '08:00', end: '09:30', cap: 30 },
    { title: 'Sunday Recovery', start: '09:00', end: '10:00', cap: 25 },
  ];
  let classIdx = 0;
  const createdClasses = [];
  for (const day of days) {
    const numClasses = day === 'saturday' || day === 'sunday' ? 3 : 5;
    for (let i = 0; i < numClasses && classIdx < classData.length; i++) {
      const data = classData[classIdx % classData.length];
      createdClasses.push({
        title: data.title,
        trainer: trainers[classIdx % trainers.length]._id,
        day,
        startTime: data.start,
        endTime: data.end,
        capacity: data.cap,
        description: `${data.title} - ${data.cap} spots available. Join us for an energizing session!`,
      });
      classIdx++;
    }
  }

  const seededClasses = await Class.create(createdClasses);
  console.log(`${seededClasses.length} classes created`);

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date();
  dayAfter.setDate(dayAfter.getDate() + 2);

  const bookings = await Booking.create([
    {
      user: user1._id,
      trainer: trainers[0]._id,
      bookingDate: tomorrow,
      bookingTime: '09:00',
      status: 'confirmed',
    },
    {
      user: user1._id,
      class: seededClasses[3]._id,
      bookingDate: dayAfter,
      bookingTime: '10:30',
      status: 'confirmed',
    },
    {
      user: user2._id,
      trainer: trainers[1]._id,
      bookingDate: tomorrow,
      bookingTime: '07:30',
      status: 'confirmed',
    },
  ]);
  console.log(`${bookings.length} bookings created`);

  const contacts = await Contact.create([
    {
      name: 'Jane Doe',
      email: 'jane@example.com',
      phone: '+1-555-0201',
      subject: 'Membership Inquiry',
      message: 'Hi, I am interested in the Pro Plan. Can you tell me more about the nutrition consultation included?',
      isRead: false,
    },
    {
      name: 'Bob Wilson',
      email: 'bob@example.com',
      phone: '+1-555-0202',
      subject: 'Personal Training',
      message: 'I would like to book a personal training session with Alex Turner. Please let me know available slots.',
      isRead: true,
    },
  ]);
  console.log(`${contacts.length} contact messages created`);

  const galleryItems = await Gallery.create([
    { title: 'Modern Gym Floor', image: 'gallery-1.jpg' },
    { title: 'Cardio Zone', image: 'gallery-2.jpg' },
    { title: 'Yoga Studio', image: 'gallery-3.jpg' },
    { title: 'Free Weights Area', image: 'gallery-4.jpg' },
    { title: 'Group Class Session', image: 'gallery-5.jpg' },
    { title: 'Locker Room', image: 'gallery-6.jpg' },
  ]);
  console.log(`${galleryItems.length} gallery items created`);

  const announcements = await Announcement.create([
    {
      title: '🎉 New Year Membership Sale!',
      description: 'Get 20% off on all annual memberships. Offer valid until January 31st. Start your fitness journey with IronForge Fitness!',
    },
    {
      title: 'New Yoga Classes Added',
      description: 'We are excited to announce new evening yoga classes with Emily Chen. Perfect for unwinding after work. Every Monday, Wednesday, and Friday at 6 PM.',
    },
    {
      title: 'Holiday Schedule Notice',
      description: 'Please note modified hours for the upcoming holiday weekend. The gym will be open 8 AM - 4 PM on Saturday and closed on Sunday.',
    },
  ]);
  console.log(`${announcements.length} announcements created`);

  console.log('');
  console.log('=== Seed Complete ===');
  console.log('Admin Login: admin@ironforge.com / admin123');
  console.log('User Login:  john@example.com / password123');
  console.log('');
  console.log('API running at http://localhost:5000');
  console.log('Health check at http://localhost:5000/api/health');
};

connectDB()
  .then(seedData)
  .catch((err) => {
    console.error('Seed error:', err);
    process.exit(1);
  })
  .finally(() => {
    setTimeout(() => process.exit(0), 1000);
  });
