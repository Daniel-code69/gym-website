export interface Feature {
  id: string
  title: string
  description: string
  icon: string
}

export const features: Feature[] = [
  {
    id: 'f1',
    title: 'State-of-the-Art Equipment',
    description: 'Premium Technogym and Life Fitness equipment with the latest technology for optimal results.',
    icon: 'FaCogs',
  },
  {
    id: 'f2',
    title: 'Expert Personal Trainers',
    description: 'Certified professionals with years of experience dedicated to your success.',
    icon: 'FaUserTie',
  },
  {
    id: 'f3',
    title: 'Diverse Class Schedule',
    description: 'Over 120 weekly classes from HIIT to Yoga, taught by world-class instructors.',
    icon: 'FaCalendarCheck',
  },
  {
    id: 'f4',
    title: 'Premium Amenities',
    description: 'Luxury locker rooms, sauna, cold plunge, towel service, and premium supplements bar.',
    icon: 'FaSpa',
  },
  {
    id: 'f5',
    title: 'Nutrition Planning',
    description: 'Custom meal plans and nutritional guidance from certified dietitians.',
    icon: 'FaAppleAlt',
  },
  {
    id: 'f6',
    title: 'Community & Events',
    description: 'Exclusive member events, challenges, and a supportive fitness community.',
    icon: 'FaUsers',
  },
]
