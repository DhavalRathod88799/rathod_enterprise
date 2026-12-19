import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, MessageSquare } from 'lucide-react';
import { contactInfo } from '../mock';
import { motion } from 'framer-motion';
import { GlowButton, SectionHeader, Reveal } from './motion';
import { images } from '../lib/images';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import { toast as sonnerToast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await axios.post(`${API}/contact`, formData);
      
      sonnerToast.success("Message Sent!", {
        description: "Thank you for contacting us. We'll get back to you soon.",
      });
      
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      
      sonnerToast.error("Error", {
        description: error.response?.data?.detail || "Failed to send message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const openWhatsApp = () => {
    window.open(`https://wa.me/918200062720?text=Hello, I need fire safety services.`, '_blank');
  };

  const infoCard = 'flex items-start space-x-4 rounded-2xl glass-dark p-5 hover:border-red-500/60 hover:bg-white/[0.08] transition-colors duration-300';
  const inputCls = 'bg-white/5 border-white/15 text-white placeholder:text-slate-400 rounded-xl h-12 focus-visible:ring-red-500 focus-visible:border-red-500 transition-colors';
  const textareaCls = 'bg-white/5 border-white/15 text-white placeholder:text-slate-400 rounded-xl min-h-[130px] focus-visible:ring-red-500 focus-visible:border-red-500 transition-colors';

  return (
    <section id="contact" className="grain relative py-28 bg-slate-950 overflow-hidden" data-testid="contact-section">
      <img src={images.firefighter} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.08]" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/85 to-slate-950" />
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-red-600/20 blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeader
          light
          title="Get In Touch"
          subtitle={'Have any kind of problem or requirement regarding fire safety system installation or projects? Talk to us. Let\'s make fire less "INDIA".'}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Reveal x={-50} y={0}>
            <div className="glass-dark rounded-3xl p-8 lg:p-10 shadow-2xl" data-testid="contact-form-card">
              <h3 className="text-2xl font-bold text-white mb-6">Send Us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-4" data-testid="contact-form">
                <Input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required data-testid="contact-name-input" className={inputCls} />
                <Input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required data-testid="contact-email-input" className={inputCls} />
                <Input type="tel" name="phone" placeholder="Your Phone" value={formData.phone} onChange={handleChange} required data-testid="contact-phone-input" className={inputCls} />
                <Textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} required rows={5} data-testid="contact-message-input" className={textareaCls} />
                <GlowButton type="submit" disabled={isSubmitting} data-testid="contact-submit-btn" className="w-full py-4">
                  <Send className="w-4 h-4 mr-2" />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </GlowButton>
              </form>

              <div className="mt-4">
                <GlowButton variant="green" onClick={openWhatsApp} data-testid="contact-whatsapp-btn" className="w-full py-4">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Chat on WhatsApp
                </GlowButton>
              </div>
            </div>
          </Reveal>

          <Reveal x={50} y={0} delay={0.15}>
            <div className="space-y-5">
              <motion.div whileHover={{ x: 6 }} className={infoCard} data-testid="contact-email-card">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-red-600 to-orange-500 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">Email</h4>
                  <a href={`mailto:${contactInfo.email}`} className="text-slate-300 hover:text-red-400 break-all">{contactInfo.email}</a>
                </div>
              </motion.div>

              <motion.div whileHover={{ x: 6 }} className={infoCard} data-testid="contact-address-card">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-600 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">Address</h4>
                  <p className="text-slate-300">{contactInfo.address}</p>
                </div>
              </motion.div>

              <motion.div whileHover={{ x: 6 }} className={infoCard} data-testid="contact-phone-card">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-red-600 to-orange-500 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Phone Numbers</h4>
                  <div className="space-y-1">
                    {contactInfo.phones.map((phone, index) => (
                      <a key={index} href={`tel:${phone}`} className="block text-slate-300 hover:text-red-400">{phone}</a>
                    ))}
                  </div>
                </div>
              </motion.div>

              <div className="rounded-3xl overflow-hidden border border-white/15 h-64 shadow-2xl">
                <iframe
                  src={contactInfo.mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Location Map"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
