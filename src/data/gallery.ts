export interface GalleryItem {
  id: string
  src: string
  alt: string
  category: string
  width: number
  height: number
}

export const galleryImages: GalleryItem[] = [
  { id: 'g1', src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80', alt: 'Weight training area', category: 'Strength', width: 600, height: 400 },
  { id: 'g2', src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80', alt: 'Cardio equipment', category: 'Cardio', width: 600, height: 750 },
  { id: 'g3', src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80', alt: 'Group training session', category: 'Classes', width: 600, height: 400 },
  { id: 'g4', src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80', alt: 'Yoga studio', category: 'Yoga', width: 600, height: 400 },
  { id: 'g5', src: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=600&q=80', alt: 'CrossFit area', category: 'CrossFit', width: 600, height: 750 },
  { id: 'g6', src: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=600&q=80', alt: 'HIIT training', category: 'Classes', width: 600, height: 400 },
  { id: 'g7', src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80', alt: 'Weight training', category: 'Strength', width: 600, height: 400 },
  { id: 'g8', src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80', alt: 'Boxing area', category: 'Cardio', width: 600, height: 750 },
  { id: 'g9', src: 'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?w=600&q=80', alt: 'Locker room', category: 'Facilities', width: 600, height: 400 },
]
