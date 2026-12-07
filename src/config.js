// Site-wide switches.
//
// BOOKINGS_PAUSED: set to true while on hiatus. This hides the booking form,
// "Book Now" buttons and email links, and shows a short "bookings paused"
// notice instead. Set back to false (and redeploy) to resume taking leads.
// Also remember to revert the "Contact Information" section in public/llms.txt.
export const BOOKINGS_PAUSED = true;
