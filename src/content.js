import { Camera, Server, Smartphone } from 'lucide-react';

// Edit your details and services here.
export const contact = {
  phoneLabel: '0702311838',
  phone: '+254702311838',
  whatsapp: '254702311838',
  email: 'codepixelbydon@gmail.com',
};

// EmailJS (emailjs.com). Paste your template ID below so bookings arrive directly.
// Template variables: from_name, reply_to, service, message
export const email = {
  serviceId: 'service_nu20nen',
  templateId: '',
  publicKey: 'IITdeNrMTRhzx63z1',
};

export const fullstackPrice = 'Up to 2.4M KES';

export const services = [
  { id: 'photography', title: 'Photography', price: '60k – 120k', booking: 'Photography', icon: Camera, points: [
    'Professional photoshoots (events, portraits, products)', 'Photo editing & retouching',
    'Creative concept shoots', 'Brand photography'] },
  { id: 'hosting', title: 'Web Hosting', price: '65k – 80k', booking: 'Web Development', icon: Server, points: [
    'Secure website hosting', 'Domain setup & configuration', 'Server maintenance', 'Performance optimization'] },
  { id: 'apps', title: 'App Development', price: '150k – 400k', booking: 'App Development', icon: Smartphone, points: [
    'Custom mobile app development', 'Web application development', 'UI/UX design integration',
    'API & backend integration', 'App testing & deployment'] },
];
