import {
  Wrench,
  Zap,
  Hammer,
  Paintbrush,
  Sparkles,
  Car,
  Hospital,
  Pill,
} from '../components/Icons';
import { SERVICE_CATEGORIES } from '../data/constants';

const ICON_MAP = {
  plumber: Wrench,
  electrician: Zap,
  carpenter: Hammer,
  painter: Paintbrush,
  cleaner: Sparkles,
  mechanic: Car,
  hospital: Hospital,
  pharmacy: Pill,
};

export function getCategoryIcon(category) {
  return ICON_MAP[category] || Wrench;
}

export function getCategoryLabel(category) {
  const match = SERVICE_CATEGORIES.find((c) => c.value === category);
  return match ? match.label : category;
}

export function formatCurrency(amount) {
  if (!amount || amount <= 0) return 'Free / Public';
  return `₹${amount}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getTodayInputValue() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
