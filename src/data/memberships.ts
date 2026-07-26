export interface MembershipPlan {
  id: string
  name: string
  price: number
  yearlyPrice: number
  description: string
  popular: boolean
  features: string[]
  excludedFeatures?: string[]
  color: string
}

export const membershipPlans: MembershipPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    yearlyPrice: 299,
    description: 'Perfect for beginners starting their fitness journey.',
    popular: false,
    color: '#ffd54f',
    features: [
      'Gym Access (6am-10pm)',
      'Basic Equipment',
      'Locker Room Access',
      '1 Free Consultation',
      'Mobile App Access',
    ],
    excludedFeatures: [
      'Personal Training',
      'Group Classes',
      'Nutrition Plan',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 59,
    yearlyPrice: 599,
    description: 'Our most popular plan with full access and perks.',
    popular: true,
    color: '#ff3b30',
    features: [
      '24/7 Gym Access',
      'All Equipment & Zones',
      'Unlimited Group Classes',
      '2 Personal Training Sessions/Month',
      'Nutrition Consultation',
      'Locker & Towel Service',
      'Mobile App Access',
      'Guest Passes (2/Month)',
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 99,
    yearlyPrice: 999,
    description: 'The ultimate experience with everything included.',
    popular: false,
    color: '#ffffff',
    features: [
      '24/7 Premium Access',
      'All Equipment & Zones',
      'Unlimited Group Classes',
      'Unlimited Personal Training',
      'Custom Nutrition Plan',
      'Locker & Towel Service',
      'Mobile App Access',
      'Unlimited Guest Passes',
      'Spa & Recovery Access',
      'Priority Booking',
      'Exclusive Events',
    ],
  },
]
