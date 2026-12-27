import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { MessageCircle, Send } from 'lucide-react';
import { contact, email, services } from './content.js';

const canSend = Boolean(email.templateId);

export default function ContactForm({ service, setService }) {
  const [form, setForm] = useState({ from_name: '', reply_to: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);
  const busy = useRef(false);
  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const text = () => `Name: ${form.from_name.trim()}\nReply to: ${form.reply_to.trim()}\nService: ${service}\n\n${form.message.trim()}`;

  async function submit(e) {
    e.preventDefault();
    const formEl = e.currentTarget;
    if (busy.current) return;
    if (!formEl.reportValidity()) return;

    if (e.nativeEvent.submitter?.value === 'whatsapp') {
      window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text())}`, '_blank', 'noopener');
      setStatus({ type: 'ok', text: 'WhatsApp should now be open. Press send there to reach us.' });
      return;
    }
    if (!canSend) {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Booking request: ' + (service || 'General'))}&body=${encodeURIComponent(text())}`;
      setStatus({ type: 'ok', text: `Your email app should open. Press send there. If nothing opens, email ${contact.email}.` });
      return;
    }
    busy.current = true;
    setSending(true);
    setStatus({ type: '', text: '' });
    try {
      await emailjs.sendForm(email.serviceId, email.templateId, formEl, { publicKey: email.publicKey });
      setForm({ from_name: '', reply_to: '', message: '' });
      setService('');
      setStatus({ type: 'ok', text: 'Message sent. We will get back to you.' });
    } catch {
      setStatus({ type: 'error', text: `The message did not send. Try WhatsApp or call ${contact.phoneLabel}.` });
    } finally {
      busy.current = false;
      setSending(false);
    }
  }

  return (
    <form className="form" id="booking-form" onSubmit={submit}>
      <div className="row">
      <label>Your name<input name="from_name" value={form.from_name} onChange={set} required pattern=".*\S.*" autoComplete="name" /></label>
      <label>Phone or email<input name="reply_to" value={form.reply_to} onChange={set} required pattern=".*\S.*" /></label>
      </div>
      <label>Service
        <select name="service" required value={service} onChange={(e) => setService(e.target.value)}>
          <option value="">Select service</option>
          {services.map((s) => <option key={s.id}>{s.booking}</option>)}
        </select>
      </label>
      <label>Message<textarea name="message" rows="4" placeholder="Briefly describe your project" value={form.message} onChange={set} required /></label>
      <div className="actions">
        <button className="btn" value="email" disabled={sending}><Send size={18} /> {sending ? 'Sending…' : 'Send booking request'}</button>
        <button className="btn ghost" value="whatsapp" disabled={sending}><MessageCircle size={18} /> Send on WhatsApp</button>
      </div>
      <p className={`status ${status.type}`} role="status">{status.text}</p>
    </form>
  );
}
