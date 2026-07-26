export interface Trainer {
  id: string
  name: string
  role: string
  image: string
  bio: string
  experience: number
  specialization: string[]
  social: {
    instagram?: string
    twitter?: string
    linkedin?: string
  }
}

export const trainers: Trainer[] = [
  {
    id: 't1',
    name: 'Alexander Volkov',
    role: 'Head Coach & Founder',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e511b?w=400&q=80',
    bio: 'Former professional athlete with a passion for transforming lives through fitness.',
    experience: 15,
    specialization: ['Strength Training', 'Athletic Performance', 'Nutrition'],
    social: { instagram: '#', twitter: '#', linkedin: '#' },
  },
  {
    id: 't2',
    name: 'Sofia Martinez',
    role: 'Yoga & Wellness Coach',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80',
    bio: 'Certified yoga instructor specializing in mindfulness and holistic wellness.',
    experience: 10,
    specialization: ['Yoga', 'Meditation', 'Flexibility'],
    social: { instagram: '#', twitter: '#', linkedin: '#' },
  },
  {
    id: 't3',
    name: 'Marcus Johnson',
    role: 'Strength & Conditioning',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80',
    bio: 'NSCA certified strength coach with expertise in functional training.',
    experience: 12,
    specialization: ['Powerlifting', 'CrossFit', 'Rehabilitation'],
    social: { instagram: '#', twitter: '#', linkedin: '#' },
  },
  {
    id: 't4',
    name: 'Emily Chen',
    role: 'Cardio & HIIT Specialist',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80',
    bio: 'High-energy coach specializing in HIIT and cardiovascular conditioning.',
    experience: 8,
    specialization: ['HIIT', 'Cardio', 'Weight Loss'],
    social: { instagram: '#', twitter: '#', linkedin: '#' },
  },
]
