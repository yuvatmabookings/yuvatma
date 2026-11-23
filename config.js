// Fallback definitions in case TRUE/FALSE are typed in uppercase
var TRUE = true, True = true, FALSE = false, False = false;

// Edit these values only. Everything else reads from here.
window.YUV = {
  // 1. Google Apps Script Web App URL
  API_URL: "https://script.google.com/macros/s/AKfycbzrez6Z5Fmq8sQQpOS2BeL3kNJwVNqUzIw5C2MWHfOruqlwpv7hmGiLH5W03cedYgJH/exec",

  // 2. Booking Status & Marketing Control
  // Set BOOKING_CLOSE to:
  //   true  -> All seats are booked! In index.html, shows 0 seats remaining + "All seats are booked, Please stay tuned for further events"
  //   false -> Normal booking mode: Opens normal booking page / registration wizard
  BOOKING_CLOSE: true,
  BOOKING_CLOSED: true,                // Alias so any spelling works!

  // Set BOOKINGS_OPEN to:
  //   false -> Marketing mode: Price is hidden, booking wizard is hidden, and "Interested" button is active
  //   true  -> Bookings are LIVE: Registration wizard is active, price is shown, and "Register now" is active!
  BOOKINGS_OPEN: true,
  BOOKINGS_OPN: true,                  // Support both spellings so it never fails!
  BOOKING_OPEN_DATE_STR: "7th November 2026",

  // 3. Trip & Eligibility
  PRICE: 1760,                         // Sleeper Bus package contribution per person (₹) - configurable
  DIRECT_PRICE: 300,                   // Own Transport / Direct at Yalagur contribution per person (₹) - configurable
  PRICE_NOTE: "(Food + Accommodation + Transport)", // Subtitle / note shown in hero section
  DIRECT_PRICE_NOTE: "(Food + Accommodation + Seva Kits • Own Transport)",
  TOTAL_SEATS: 36,                      // Total bus seat capacity (live tracked)
  AGE_MIN: 18,                          // Age limit minimum
  AGE_MAX: 30,                          // Age limit maximum

  // 4. Payment UPI Details
  UPI_ID: "328511380177528@cnrb",              // Shown in payment step & QR code
  UPI_NAME: "YUVATMA",

  // 5. Admin Panel Security
  // Note: Admin passcodes are stored privately in Google Apps Script (Script Properties & Admins tab)
  // and are NOT stored in this public source code. You can change passwords anytime from admin.html!
  ADMIN_PASSCODE: "",                   // Kept empty: Authenticated securely via Google Apps Script

  // 6. WhatsApp & Contact Details
  WHATSAPP_GROUP: "https://chat.whatsapp.com/E0sBKM5HKgl7DMPtVPsWwL?s=cl&p=a&iam=2",
  WHATSAPP: "https://chat.whatsapp.com/E0sBKM5HKgl7DMPtVPsWwL?s=cl&p=a&iam=2",
  WHATSAPP_SCREENSHOT_PHONE: "919739755771", // Number to send payment screenshot to
  PHONE: "+91 9739755771",              // Vivek Jahagirdar
  PHONE2: "+91 9113693518",             // Vishvesha V
  EMAIL: "yuvatma.bookings@gmail.com"
};
