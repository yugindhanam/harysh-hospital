import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Activity, ArrowDown, ArrowRight, Check, Building2, ClipboardPlus, Heart, HeartHandshake, MapPin, Menu, MessageCircle, Phone, Plus, ShieldCheck, Stethoscope, UserRound, UsersRound, X } from 'lucide-react'
import { appointmentUrl, hospital, doctors, services } from './data'
import './styles.css'

const navigation = [['Home', '#home'], ['About', '#about'], ['Doctors', '#doctors'], ['Contact', '#contact']]

function AppointmentButton({ children = 'Book Appointment', className = '', light = false }) {
  return <a href={appointmentUrl} className={`button ${light ? 'button-white' : 'button-primary'} ${className}`}><MessageCircle size={18} aria-hidden="true" /><span>{children}</span><ArrowRight size={17} aria-hidden="true" /></a>
}

function Brand({ footer = false }) {
  return <a className={`brand ${footer ? 'brand-footer' : ''}`} href="#home" aria-label="Harish Hospital home"><img className="hospital-logo" src="/images/harish-hospital-logo.png" alt="Harish Hospital - Healing Hands, Caring Hearts" width="1536" height="1024" /></a>
}

function Navbar() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const closeOnEscape = (event) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])
  return <>
    <div className="topbar"><div className="container flex items-center justify-between gap-4"><span className="flex items-center gap-2"><MapPin size={13} />{hospital.location}</span><a href={hospital.phoneLink} className="flex items-center gap-2"><Phone size={13} /><span>{hospital.phone}</span></a></div></div>
    <header className="header"><div className="container navbar"><Brand /><nav className="desktop-nav" aria-label="Main navigation">{navigation.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav><AppointmentButton className="nav-appointment" /><button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
      {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navigation.map(([label, href]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>)}<AppointmentButton /></nav>}
    </header>
  </>
}

function SectionLabel({ children, light = false }) { return <div className={`section-label ${light ? 'label-light' : ''}`}><span />{children}</div> }

function Hero() {
  return <section id="home" className="hero hero-background">
    <img className="hero-background-image" src="/images/reception.png" alt="Harish Hospital reception desk and patient waiting area" fetchPriority="high" width="951" height="1654" />
    <div className="hero-shade" aria-hidden="true" />
    <div className="container hero-foreground">
      <div className="hero-copy">
        <h1>Your Health,<br />Our <span>Priority.</span></h1>
        <div className="hero-actions"><AppointmentButton>Book an Appointment</AppointmentButton><a href="#doctors" className="button button-outline">Meet Our Doctors<ArrowRight size={17} /></a></div>
        <div className="hero-note"><ShieldCheck size={17} /><span>Personal care. Simple appointments. Peace of mind.</span></div>
      </div>
      <div className="hero-reception-label"><MapPin size={18} /><div><strong>Welcome to Harish Hospital</strong><span>Our reception &amp; waiting area</span></div></div>
    </div>
    <div className="container hero-bottom"><span>YOUR WELL-BEING, AT THE HEART OF WHAT WE DO</span><a href="#about" aria-label="Discover Harish Hospital"><ArrowDown size={17} /></a></div>
  </section>
}

function CareValues() {
  const values = [{ icon: HeartHandshake, title: 'Care that listens', text: 'Every person. Every concern.' }, { icon: UsersRound, title: 'A personal approach', text: 'You and your family come first.' }, { icon: MessageCircle, title: 'Easy appointments', text: 'Just a WhatsApp message away.' }]
  return <div className="values-section"><div className="container values-grid">{values.map(({ icon: Icon, title, text }) => <div className="value" key={title}><span className="value-icon"><Icon size={25} strokeWidth={1.5} /></span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div>
}

function About() {
  return <section className="section" id="about"><div className="container about-grid"><div className="about-visual"><img src="/images/care.jpg" alt="Illustrative photograph of a healthcare professional holding a phone" loading="lazy" width="900" height="1000" /><span className="about-image-label"><Heart size={18} />People first. Always.</span><span className="about-photo-note">Illustrative healthcare image</span></div><div className="about-copy"><SectionLabel>WELCOME TO HARISH HOSPITAL</SectionLabel><h2>Good health begins<br />with <span>genuine care.</span></h2><p>{hospital.about}</p><p>{hospital.aboutSecondary}</p><div className="about-principles"><span><Check size={16} />Patient-focused approach</span><span><Check size={16} />Care for our community</span></div><a href="#contact" className="text-link">Get to know us<ArrowRight size={17} /></a></div></div></section>
}

function Doctors() {
  return <section id="doctors" className="section doctors-section"><div className="container"><div className="section-heading"><div><SectionLabel>THE PEOPLE BEHIND YOUR CARE</SectionLabel><h2>Meet our <span>doctors.</span></h2></div><p>Get to know the people who will care for you.<br />Meet Dr. Kamaraj and Dr. B. Santha Berupa.</p></div><div className="doctors-grid">{doctors.map(doctor => <article className="doctor-card" key={doctor.id}><div className="doctor-portrait">{doctor.image ? <img src={doctor.image} alt={doctor.name} loading="lazy" /> : <><div className="portrait-rings"><UserRound size={81} strokeWidth={1} /></div><span className="portrait-label">PROFILE PHOTO COMING SOON</span></>}</div><div className="doctor-details"><span className="profile-tag">{doctor.role || 'PROFILE TO BE UPDATED'}</span><h3>{doctor.name}</h3><p>{doctor.qualification}</p><div className="doctor-facts"><span><Stethoscope size={17} />{doctor.specialization}</span><span><ClipboardPlus size={17} />{doctor.experience}</span>{doctor.currentPosition && <span><Building2 size={17} />{doctor.currentPosition}</span>}{doctor.location && <span><MapPin size={17} />{doctor.location}</span>}</div><a href={appointmentUrl} className="doctor-book">Book an Appointment<ArrowRight size={18} /></a></div></article>)}</div><p className="details-note">Dr. B. Santha Berupa’s experience details will be updated after confirmation.</p></div></section>
}

function Services() {
  const icons = { stethoscope: Stethoscope, heart: Heart, activity: Activity, clipboard: ClipboardPlus }
  return <section className="section services-section" id="services"><div className="container"><div className="center-heading"><SectionLabel>SUPPORTING YOUR WELL-BEING</SectionLabel><h2>Care for your <span>everyday health.</span></h2><p>Explore the healthcare services available at Harish Hospital.</p></div><div className="services-grid">{services.map(service => { const Icon = icons[service.icon] || Stethoscope; return <article className="service-card" key={service.id}><span className="service-icon"><Icon size={27} strokeWidth={1.5} /></span><h3>{service.name}</h3>{service.description && <p>{service.description}</p>}</article> })}</div><p className="services-note">Looking for a particular service? <a href={appointmentUrl}>Ask us on WhatsApp<ArrowRight size={14} /></a></p></div></section>
}

function AppointmentBanner() {
  return <section className="container appointment-banner"><div className="banner-symbol"><Plus size={180} strokeWidth={1} /></div><div className="banner-copy"><SectionLabel light>LET’S TAKE THE NEXT STEP, TOGETHER</SectionLabel><h2>A healthier tomorrow<br />starts with a conversation.</h2><p>Reach out on WhatsApp. We’re here to help you get started.</p></div><div className="banner-action"><AppointmentButton light>Book an Appointment</AppointmentButton><span><MessageCircle size={14} />Simple. Direct. No registration.</span></div></section>
}

function Contact() {
  return <section id="contact" className="section contact-section"><div className="container contact-grid"><div><SectionLabel>WE’RE CLOSE TO HOME</SectionLabel><h2>Let’s <span>connect.</span></h2><p className="contact-intro">Have a question or ready to plan your visit?<br />We’d love to hear from you.</p><div className="contact-item"><span className="value-icon"><MapPin size={22} /></span><div><h3>Visit Harish Hospital</h3><p>{hospital.address}</p><a href={hospital.mapUrl} className="text-link" target="_blank" rel="noopener noreferrer">Open in Google Maps<ArrowRight size={15} /></a></div></div><div className="contact-item"><span className="value-icon"><Phone size={21} /></span><div><h3>Call or WhatsApp</h3><a className="contact-phone" href={hospital.phoneLink}>{hospital.phone}</a><p>Contact us for appointments and enquiries.</p></div></div><a href={appointmentUrl} className="text-link">Chat with us on WhatsApp<ArrowRight size={17} /></a></div><div className="map-panel">{hospital.mapEmbedUrl ? <iframe title="Harish Hospital location" src={hospital.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /> : <><div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" /><div className="map-content"><span className="map-pin"><MapPin size={33} /></span><h3>Harish Hospital</h3><p>{hospital.address}</p><span className="map-pending">Exact map location coming soon</span></div><div className="map-footer"><MapPin size={14} />Location preview · Map to be updated</div></>}</div></div></section>
}

function Footer() {
  return <footer><div className="container footer-grid"><div className="footer-about"><Brand footer /><p>Compassionate care, close to home.<br />Your health is at the heart of what we do.</p></div><div><h3>Explore</h3><div className="footer-links">{navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div></div><div><h3>Get in touch</h3><a className="footer-contact" href={hospital.phoneLink}><Phone size={15} />{hospital.phone}</a><p className="footer-address"><MapPin size={17} /><span>{hospital.address}</span></p></div><div className="footer-appointment"><h3>A message away</h3><p>Take the first step towards<br />your next appointment.</p><a href={appointmentUrl}>Let’s talk<ArrowRight size={16} /></a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Harish Hospital. All rights reserved.</span><span>Made with <Heart size={12} aria-label="love" /> by <a className="developer-credit" href="https://github.com/yugindhanam" target="_blank" rel="noopener noreferrer">@yugindhanam</a></span></div></footer>
}

function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><Navbar /><main id="main"><Hero /><CareValues /><About /><Doctors /><Services /><AppointmentBanner /><Contact /></main><Footer /><a className="floating-whatsapp" href={appointmentUrl} aria-label="Book an appointment on WhatsApp"><MessageCircle size={25} /></a></>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)

