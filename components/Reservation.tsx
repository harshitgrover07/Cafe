import React, { useState } from 'react';
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react';
import { Reservation as ReservationType } from '../types';

interface ReservationProps {
  onReservationSubmit?: (reservation: Omit<ReservationType, 'id' | 'status' | 'createdAt'>) => void;
}

const Reservation: React.FC<ReservationProps> = ({ onReservationSubmit }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    requests: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Call the parent handler if it exists
    if (onReservationSubmit) {
      onReservationSubmit({
        name: formData.name,
        phone: formData.phone,
        date: formData.date,
        time: formData.time,
        guests: parseInt(formData.guests),
        requests: formData.requests
      });
    }

    // Simulate API delay for UX
    setTimeout(() => setStep('success'), 600);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-brand-cream py-16" id="reservations">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-xl overflow-hidden max-w-5xl mx-auto">
          
          {/* Visual Side */}
          <div className="md:w-5/12 bg-brand-dark text-white p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/seed/cafeinterior/800/1200')] bg-cover bg-center"></div>
            <div className="relative z-10">
              <h3 className="font-serif text-3xl font-bold mb-4">Book a Table</h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                Reserve your spot at Refections Cafe. Whether it's a romantic dinner, a family gathering, or a coffee catch-up.
              </p>
              
              <div className="space-y-4 text-sm border-t border-white/10 pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-terracotta flex items-center justify-center">
                    <Users size={16} />
                  </div>
                  <span>Groups up to 15 people</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-terracotta flex items-center justify-center">
                    <Clock size={16} />
                  </div>
                  <span>Hold time: 15 minutes</span>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 mt-8">
               <p className="text-xs text-gray-400">For larger events, please contact us directly.</p>
            </div>
          </div>

          {/* Form Side */}
          <div className="md:w-7/12 p-8 md:p-12">
            {step === 'form' ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Date</label>
                    <div className="relative">
                      <input 
                        type="date" 
                        name="date"
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Time</label>
                    <div className="relative">
                      <select 
                        name="time"
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-terracotta appearance-none"
                        onChange={handleChange}
                      >
                        <option value="">Select Time</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="13:00">1:00 PM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="19:00">7:00 PM</option>
                        <option value="20:00">8:00 PM</option>
                        <option value="21:00">9:00 PM</option>
                      </select>
                      <Clock className="absolute right-4 top-3.5 text-gray-400 pointer-events-none" size={18} />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Guests</label>
                  <select 
                    name="guests" 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                    onChange={handleChange}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'People'}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      placeholder="Your Full Name"
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Phone</label>
                    <input 
                      type="tel" 
                      name="phone"
                      placeholder="Mobile Number"
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Special Requests</label>
                  <textarea 
                    name="requests"
                    rows={3}
                    placeholder="Allergies, high chair, special occasion?"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button type="submit" className="w-full bg-brand-terracotta text-white font-bold py-4 rounded-lg hover:bg-orange-800 transition-colors shadow-lg mt-4">
                  Confirm Reservation
                </button>
              </form>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-fade-in">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                  <CheckCircle size={48} />
                </div>
                <h4 className="font-serif text-3xl font-bold text-gray-900">Request Received!</h4>
                <p className="text-gray-600 max-w-sm">
                  Thank you, <strong>{formData.name}</strong>. We have received your request for <strong>{formData.guests} guests</strong> on <strong>{formData.date}</strong>. We will confirm via SMS shortly.
                </p>
                <button onClick={() => setStep('form')} className="text-brand-terracotta font-bold hover:underline mt-4">
                  Make another booking
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservation;