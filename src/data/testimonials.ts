export interface Testimonial {
  id: string
  name: string
  role: string
  image: string
  content: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    id: 'test1',
    name: 'James Mitchell',
    role: 'Premium Member',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&q=80',
    content: 'This gym transformed my life. The trainers are world-class and the facilities are absolutely top-notch. I\'ve never been in better shape.',
    rating: 5,
  },
  {
    id: 'test2',
    name: 'Sarah Thompson',
    role: 'Elite Member',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&q=80',
    content: 'The attention to detail here is incredible. From the equipment to the coaching, everything is premium. Best decision I ever made for my health.',
    rating: 5,
  },
  {
    id: 'test3',
    name: 'David Park',
    role: 'Premium Member',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    content: 'I\'ve been a member at many gyms over the years, but none compare to this. The community, the energy, the results — it\'s unmatched.',
    rating: 5,
  },
  {
    id: 'test4',
    name: 'Jessica Williams',
    role: 'Starter Member',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&q=80',
    content: 'As someone who was nervous about starting my fitness journey, the staff here made me feel completely welcome. Six months in and I\'ve never looked back.',
    rating: 4,
  },
  {
    id: 'test5',
    name: 'Michael Chen',
    role: 'Elite Member',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
    content: 'The personal training program is extraordinary. I\'ve achieved results I didn\'t think were possible. Worth every penny.',
    rating: 5,
  },
]
