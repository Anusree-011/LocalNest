export const DEFAULT_TOWN = 'Kanhangad';

export const TOWNS = ['Kanhangad', 'Nileshwar', 'Bekal', 'Kasaragod', 'Hosdurg'];

export const SERVICE_CATEGORIES = [
  { value: 'plumber', label: 'Plumber', description: 'Leaks, pipes & fittings', isEmergency: false },
  { value: 'electrician', label: 'Electrician', description: 'Wiring, fans & switchboards', isEmergency: false },
  { value: 'carpenter', label: 'Carpenter', description: 'Furniture, doors & repairs', isEmergency: false },
  { value: 'painter', label: 'Painter', description: 'Interior & exterior coats', isEmergency: false },
  { value: 'cleaner', label: 'Cleaner', description: 'Home & deep cleaning', isEmergency: false },
  { value: 'mechanic', label: 'Mechanic', description: 'Two-wheeler & car help', isEmergency: false },
  { value: 'hospital', label: 'Hospital', description: '24/7 care & emergency', isEmergency: true },
  { value: 'pharmacy', label: 'Pharmacy', description: 'Medicines & night stores', isEmergency: true },
];

export const HELPER_STATUSES = ['Available Now', 'Busy', 'Offline'];

export const BOOKING_STATUSES = ['pending', 'confirmed', 'completed', 'cancelled'];

export const TIME_SLOTS = [
  '08:00 AM - 10:00 AM',
  '10:00 AM - 12:00 PM',
  '12:00 PM - 02:00 PM',
  '02:00 PM - 04:00 PM',
  '04:00 PM - 06:00 PM',
  '06:00 PM - 08:00 PM',
];

export const NEWS_TAGS = ['Civic Alert', 'Health', 'Event', 'Local News'];
