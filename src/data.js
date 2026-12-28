// Edit hospital copy, doctor profiles, and service details here.
// Replace stock photographs with approved hospital photographs when available.
export const appointmentUrl = 'https://wa.me/919790132826?text=Hello%20Harish%20Hospital%2C%20I%20would%20like%20to%20book%20an%20appointment'
const hospitalCoordinates = '10.281979665389887, 77.92084110248011'
const mapQuery = encodeURIComponent(hospitalCoordinates)

export const hospital = {
  name: 'Harish Hospital',
  location: 'Chinnalapatti, Dindigul',
  address: 'Chinnalapatti, Dindigul, Tamil Nadu, India',
  coordinates: hospitalCoordinates,
  phone: '+91 9790132826',
  phoneLink: 'tel:+919790132826',
  about: 'Welcome to Harish Hospital, owned by Dr. Kamaraj and located in Chinnalapatti, Dindigul, Tamil Nadu. Dr. Kamaraj holds an MBBS, Diploma in Anaesthesiology, and M.D.(General Medicine), with specialties in General Medicine and Anesthesiology. He has 30+ years of experience and currently serves as Dean at Dindigul GH. We believe that healthcare begins with listening, understanding, and treating every person with care and respect.',
  aboutSecondary: 'Dr. B. Santha Berupa, MBBS, is a General Practitioner and the Hospital Manager. Our focus is simple: quality healthcare, clear communication, and a reassuring experience for patients and their families. Get in touch to learn more about our medical services and appointment availability.',
  // Both map links use the corrected exact coordinates supplied by the hospital.
  mapEmbedUrl: `https://maps.google.com/maps?q=${mapQuery}&output=embed`,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
}

export const doctors = [
  { id: 1, name: 'Dr. Kamaraj', role: 'Hospital Owner', qualification: 'MBBS, Diploma in Anaesthesiology, M.D.(General Medicine)', specialization: 'General Medicine, Anesthesiology', location: 'Chinnalapatti, Dindigul, Tamil Nadu', experience: '30+ years of experience', currentPosition: 'Dean, Dindigul GH', image: '/images/dr-kamaraj.jpeg' },
  { id: 2, name: 'Dr. B. Santha Berupa', role: 'Hospital Manager', qualification: 'MBBS', specialization: 'General Practitioner', location: 'Dindigul, Tamil Nadu', experience: '[Experience]', image: '/images/dr-santha-berupa.png' },
]

export const services = [
  { id: 1, name: 'Outpatient & Inpatient Care', description: '', icon: 'stethoscope' },
  { id: 2, name: 'Emergency & Critical Care', description: '', icon: 'heart' },
  { id: 3, name: 'Medical & Surgical Services', description: '', icon: 'activity' },
  { id: 4, name: 'Diagnostics & Pharmacy', description: '', icon: 'clipboard' },
]
