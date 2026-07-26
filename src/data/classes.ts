export interface ClassData {
  id: string
  name: string
  time: string
  duration: string
  trainer: string
  day: string
  category: string
  spots: number
  image: string
}

export const classCategories = ['All', 'Strength', 'Cardio', 'Yoga', 'HIIT', 'CrossFit']

export const weeklyClasses: ClassData[] = [
  { id: 'c1', name: 'Morning Power Lift', time: '06:00', duration: '60 min', trainer: 'Marcus Johnson', day: 'Monday', category: 'Strength', spots: 8, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&q=80' },
  { id: 'c2', name: 'Cardio Rush', time: '07:00', duration: '45 min', trainer: 'Emily Chen', day: 'Monday', category: 'Cardio', spots: 5, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80' },
  { id: 'c3', name: 'HIIT Explosive', time: '08:00', duration: '40 min', trainer: 'Emily Chen', day: 'Monday', category: 'HIIT', spots: 3, image: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=200&q=80' },
  { id: 'c4', name: 'Yoga Flow', time: '09:30', duration: '75 min', trainer: 'Sofia Martinez', day: 'Monday', category: 'Yoga', spots: 12, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=200&q=80' },
  { id: 'c5', name: 'CrossFit WOD', time: '17:00', duration: '60 min', trainer: 'Marcus Johnson', day: 'Monday', category: 'CrossFit', spots: 6, image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=200&q=80' },
  { id: 'c6', name: 'Evening Strength', time: '18:00', duration: '60 min', trainer: 'Alexander Volkov', day: 'Monday', category: 'Strength', spots: 4, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&q=80' },
  { id: 'c7', name: 'Morning Yoga', time: '06:30', duration: '60 min', trainer: 'Sofia Martinez', day: 'Tuesday', category: 'Yoga', spots: 10, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=200&q=80' },
  { id: 'c8', name: 'Strength Foundation', time: '08:00', duration: '50 min', trainer: 'Alexander Volkov', day: 'Tuesday', category: 'Strength', spots: 7, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&q=80' },
  { id: 'c9', name: 'Cardio Burn', time: '09:00', duration: '45 min', trainer: 'Emily Chen', day: 'Tuesday', category: 'Cardio', spots: 5, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80' },
  { id: 'c10', name: 'HIIT Express', time: '12:00', duration: '30 min', trainer: 'Emily Chen', day: 'Tuesday', category: 'HIIT', spots: 8, image: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=200&q=80' },
  { id: 'c11', name: 'CrossFit Advanced', time: '17:30', duration: '60 min', trainer: 'Marcus Johnson', day: 'Tuesday', category: 'CrossFit', spots: 4, image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=200&q=80' },
  { id: 'c12', name: 'Evening Power Yoga', time: '18:30', duration: '60 min', trainer: 'Sofia Martinez', day: 'Tuesday', category: 'Yoga', spots: 6, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=200&q=80' },
  { id: 'c13', name: 'Power Lifting', time: '06:00', duration: '60 min', trainer: 'Marcus Johnson', day: 'Wednesday', category: 'Strength', spots: 6, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&q=80' },
  { id: 'c14', name: 'Cardio Intervals', time: '07:30', duration: '45 min', trainer: 'Emily Chen', day: 'Wednesday', category: 'Cardio', spots: 4, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80' },
  { id: 'c15', name: 'CrossFit Open Gym', time: '09:00', duration: '90 min', trainer: 'Marcus Johnson', day: 'Wednesday', category: 'CrossFit', spots: 10, image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=200&q=80' },
  { id: 'c16', name: 'HIIT Circuit', time: '12:00', duration: '40 min', trainer: 'Emily Chen', day: 'Wednesday', category: 'HIIT', spots: 5, image: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=200&q=80' },
  { id: 'c17', name: 'Restorative Yoga', time: '17:00', duration: '75 min', trainer: 'Sofia Martinez', day: 'Wednesday', category: 'Yoga', spots: 8, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=200&q=80' },
  { id: 'c18', name: 'Evening Strength', time: '18:30', duration: '60 min', trainer: 'Alexander Volkov', day: 'Wednesday', category: 'Strength', spots: 3, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&q=80' },
  { id: 'c19', name: 'Sunrise Yoga', time: '06:00', duration: '60 min', trainer: 'Sofia Martinez', day: 'Thursday', category: 'Yoga', spots: 10, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=200&q=80' },
  { id: 'c20', name: 'Strength & Power', time: '07:30', duration: '60 min', trainer: 'Alexander Volkov', day: 'Thursday', category: 'Strength', spots: 5, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&q=80' },
  { id: 'c21', name: 'Cardio Kickboxing', time: '09:00', duration: '45 min', trainer: 'Emily Chen', day: 'Thursday', category: 'Cardio', spots: 7, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80' },
  { id: 'c22', name: 'HIIT Max', time: '17:00', duration: '40 min', trainer: 'Emily Chen', day: 'Thursday', category: 'HIIT', spots: 3, image: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=200&q=80' },
  { id: 'c23', name: 'CrossFit Competition', time: '18:00', duration: '90 min', trainer: 'Marcus Johnson', day: 'Thursday', category: 'CrossFit', spots: 4, image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=200&q=80' },
  { id: 'c24', name: 'Evening Flow Yoga', time: '19:00', duration: '60 min', trainer: 'Sofia Martinez', day: 'Thursday', category: 'Yoga', spots: 6, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=200&q=80' },
  { id: 'c25', name: 'Weekend Strength', time: '07:00', duration: '60 min', trainer: 'Marcus Johnson', day: 'Friday', category: 'Strength', spots: 8, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&q=80' },
  { id: 'c26', name: 'Cardio Party', time: '08:30', duration: '45 min', trainer: 'Emily Chen', day: 'Friday', category: 'Cardio', spots: 10, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80' },
  { id: 'c27', name: 'HIIT Blast', time: '10:00', duration: '40 min', trainer: 'Emily Chen', day: 'Friday', category: 'HIIT', spots: 5, image: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=200&q=80' },
  { id: 'c28', name: 'Recovery Yoga', time: '11:30', duration: '60 min', trainer: 'Sofia Martinez', day: 'Friday', category: 'Yoga', spots: 12, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=200&q=80' },
  { id: 'c29', name: 'Weekend Warrior', time: '08:00', duration: '90 min', trainer: 'Alexander Volkov', day: 'Saturday', category: 'CrossFit', spots: 6, image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=200&q=80' },
  { id: 'c30', name: 'Saturday Yoga', time: '10:00', duration: '75 min', trainer: 'Sofia Martinez', day: 'Saturday', category: 'Yoga', spots: 8, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=200&q=80' },
  { id: 'c31', name: 'Strength Circuit', time: '11:30', duration: '45 min', trainer: 'Marcus Johnson', day: 'Saturday', category: 'Strength', spots: 5, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&q=80' },
  { id: 'c32', name: 'Sunday Recovery', time: '09:00', duration: '60 min', trainer: 'Sofia Martinez', day: 'Sunday', category: 'Yoga', spots: 15, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=200&q=80' },
]
