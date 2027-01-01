import { mockBookings } from '../data/mockBookings';
import { readStorage, writeStorage } from './storage';

const STORAGE_KEY = 'localnest_bookings_v1';

function loadBookings() {
  return readStorage(STORAGE_KEY, mockBookings);
}

function saveBookings(bookings) {
  writeStorage(STORAGE_KEY, bookings);
}

export async function getBookings() {
  return loadBookings().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function getBookingsByUser(userId) {
  const bookings = await getBookings();
  return userId ? bookings.filter((b) => b.userId === userId) : [];
}

export async function getBookingsByHelper(helperId) {
  const bookings = await getBookings();
  return helperId ? bookings.filter((b) => b.helperId === helperId) : [];
}

export async function getBookedSlots(helperId, date) {
  const bookings = loadBookings();
  return bookings
    .filter(
      (b) =>
        b.helperId === helperId &&
        b.date === date &&
        (b.status === 'pending' || b.status === 'confirmed')
    )
    .map((b) => b.timeSlot);
}

// POST /api/bookings
export async function createBooking({ userId, helperId, date, timeSlot, issueNote = '', customerAddress }) {
  const bookings = loadBookings();

  const conflict = bookings.find(
    (b) =>
      b.helperId === helperId &&
      b.date === date &&
      b.timeSlot === timeSlot &&
      (b.status === 'pending' || b.status === 'confirmed')
  );

  if (conflict) {
    throw new Error('This slot is already booked. Choose another time.');
  }

  const newBooking = {
    _id: `b-${Date.now()}`,
    userId,
    helperId,
    date,
    timeSlot,
    issueNote: issueNote.trim(),
    customerAddress: customerAddress.trim(),
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  saveBookings([newBooking, ...bookings]);
  return newBooking;
}

// PATCH /api/bookings/:id/status
export async function updateBookingStatus(id, status) {
  const bookings = loadBookings();
  let updated = null;
  const next = bookings.map((b) => {
    if (b._id === id) {
      updated = { ...b, status };
      return updated;
    }
    return b;
  });

  if (!updated) {
    throw new Error('Booking not found');
  }

  saveBookings(next);
  return updated;
}
