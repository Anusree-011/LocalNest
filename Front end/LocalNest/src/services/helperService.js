import { mockHelpers } from '../data/mockHelpers';
import { readStorage, writeStorage } from './storage';

const STORAGE_KEY = 'localnest_helpers_v1';

function loadHelpers() {
  return readStorage(STORAGE_KEY, mockHelpers);
}

function saveHelpers(helpers) {
  writeStorage(STORAGE_KEY, helpers);
}

// GET /api/helpers?town=Kanhangad&category=plumber&lat=...&lng=...&radius=5000
export async function getHelpers({
  town = '',
  category = '',
  status = '',
  search = '',
  emergencyOnly = false,
  excludeEmergency = false,
} = {}) {
  const query = search.trim().toLowerCase();
  const helpers = loadHelpers();

  return helpers.filter((helper) => {
    if (town && helper.town.toLowerCase() !== town.toLowerCase()) return false;
    if (category && helper.category !== category) return false;
    if (status && helper.status !== status) return false;
    if (emergencyOnly && !helper.isEmergency) return false;
    if (excludeEmergency && helper.isEmergency) return false;
    if (query) {
      const haystack = `${helper.name} ${helper.category} ${helper.address} ${helper.town}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export async function getHelperById(id) {
  const helpers = loadHelpers();
  return helpers.find((h) => h._id === id) || null;
}

export async function getHelperByUserId(userId) {
  const helpers = loadHelpers();
  return helpers.find((h) => h.userId === userId) || null;
}

// POST /api/helpers
export async function registerHelper(payload) {
  const helpers = loadHelpers();
  const newHelper = {
    _id: `h-${Date.now()}`,
    userId: payload.userId || null,
    name: payload.name,
    category: payload.category,
    phone: payload.phone,
    town: payload.town,
    address: payload.address,
    visitingCharge: Number(payload.visitingCharge) || 0,
    workingHours: payload.workingHours || '9:00 AM - 6:00 PM',
    status: 'Available Now',
    isEmergency: payload.category === 'hospital' || payload.category === 'pharmacy',
    isVerified: false,
    location: {
      type: 'Point',
      coordinates: [parseFloat(payload.lng) || 75.0928, parseFloat(payload.lat) || 12.3106],
    },
  };
  saveHelpers([newHelper, ...helpers]);
  return newHelper;
}

// PATCH /api/helpers/:id/status
export async function updateHelperStatus(id, status) {
  const helpers = loadHelpers();
  let updated = null;
  const next = helpers.map((h) => {
    if (h._id === id) {
      updated = { ...h, status };
      return updated;
    }
    return h;
  });
  if (!updated) {
    throw new Error('Helper not found');
  }
  saveHelpers(next);
  return updated;
}
