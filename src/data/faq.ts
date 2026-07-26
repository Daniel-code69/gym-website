export interface FAQItem {
  id: string
  question: string
  answer: string
}

export const faqData: FAQItem[] = [
  {
    id: 'faq1',
    question: 'What are your operating hours?',
    answer: 'Our Premium and Elite members enjoy 24/7 access. Starter members have access from 6 AM to 10 PM daily. Our staff is available during all operating hours to assist you.',
  },
  {
    id: 'faq2',
    question: 'Do you offer free trials?',
    answer: 'Yes! We offer a 3-day free trial that includes full access to our facilities and one group class. It\'s the perfect way to experience what we offer before committing.',
  },
  {
    id: 'faq3',
    question: 'Can I freeze my membership?',
    answer: 'Absolutely. You can freeze your membership for up to 3 months per year. Simply provide 7 days notice and there\'s a small administrative fee of $10/month during the freeze period.',
  },
  {
    id: 'faq4',
    question: 'Are personal training sessions included?',
    answer: 'Personal training sessions are included based on your membership tier. Starter members get 1 free consultation, Premium members receive 2 sessions per month, and Elite members enjoy unlimited personal training.',
  },
  {
    id: 'faq5',
    question: 'What amenities do you offer?',
    answer: 'We offer state-of-the-art equipment, separate strength and cardio zones, group fitness studios, a yoga studio, locker rooms with showers, towel service, and a recovery area with sauna and cold plunge (Elite access).',
  },
  {
    id: 'faq6',
    question: 'Is there parking available?',
    answer: 'Yes, we have a dedicated parking lot with 100+ spaces. Premium and Elite members also get access to reserved parking spots closest to the entrance.',
  },
  {
    id: 'faq7',
    question: 'Do you offer nutrition counseling?',
    answer: 'Yes! Nutrition counseling is available for all members. Premium members get one consultation, and Elite members receive a comprehensive custom nutrition plan with ongoing support.',
  },
  {
    id: 'faq8',
    question: 'Can I bring a guest?',
    answer: 'Yes! Premium members can bring 2 guests per month, and Elite members enjoy unlimited guest passes. Guests must sign a waiver and be accompanied by a member during their visit.',
  },
]
