export interface Program {
  id: string
  name: string
  description: string
  image: string
  icon: string
  duration: string
  intensity: string
  color: string
}

export const programs: Program[] = [
  {
    id: 'p1',
    name: 'Strength Training',
    description: 'Build muscle and increase strength with our comprehensive resistance training programs.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80',
    icon: 'FaDumbbell',
    duration: '45-60 min',
    intensity: 'Moderate-High',
    color: '#ff3b30',
  },
  {
    id: 'p2',
    name: 'Cardio Blast',
    description: 'High-energy cardiovascular training to boost endurance and burn calories.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
    icon: 'FaHeartbeat',
    duration: '30-45 min',
    intensity: 'High',
    color: '#ff6b35',
  },
  {
    id: 'p3',
    name: 'CrossFit',
    description: 'Functional movements performed at high intensity for overall fitness.',
    image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&q=80',
    icon: 'FaFire',
    duration: '60 min',
    intensity: 'Very High',
    color: '#ffd54f',
  },
  {
    id: 'p4',
    name: 'Weight Loss',
    description: 'Structured programs combining exercise and nutrition for sustainable results.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80',
    icon: 'FaWeight',
    duration: '45-60 min',
    intensity: 'Moderate',
    color: '#4ecdc4',
  },
  {
    id: 'p5',
    name: 'Yoga & Flexibility',
    description: 'Improve flexibility, balance, and mental wellbeing through mindful movement.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80',
    icon: 'FaSpa',
    duration: '60-75 min',
    intensity: 'Low-Moderate',
    color: '#a855f7',
  },
  {
    id: 'p6',
    name: 'HIIT',
    description: 'Alternating between intense bursts of activity and fixed periods of rest.',
    image: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=400&q=80',
    icon: 'FaBolt',
    duration: '30-40 min',
    intensity: 'Very High',
    color: '#f59e0b',
  },
]
