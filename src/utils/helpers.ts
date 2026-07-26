export function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ')
}

export function formatPrice(price: number) {
  return `$${price}/mo`
}

export function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function getBMIStatus(bmi: number) {
  if (bmi < 18.5) return { label: 'Underweight', color: '#f59e0b', description: 'You may need to gain some weight. Consult with our nutrition experts.' }
  if (bmi < 25) return { label: 'Normal', color: '#22c55e', description: 'Great shape! Keep up the good work with regular exercise.' }
  if (bmi < 30) return { label: 'Overweight', color: '#f97316', description: 'Consider our customized fitness programs to reach your ideal weight.' }
  return { label: 'Obese', color: '#ef4444', description: 'Start your transformation journey with our expert guidance today.' }
}
