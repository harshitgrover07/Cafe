import React, { useState } from 'react';
import { BUSINESS_INFO, IMAGES, REVIEWS } from '../constants';
import { Star, MapPin, Clock, Truck, ShieldCheck, Heart, ArrowRight, Quote, Lock, Send, AlertCircle, Check } from 'lucide-react';
import { Link } from './Layout';

// --- Hero Section ---
export const Hero: React.FC = () => {
  return (
    <div className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={IMAGES.hero} 
          alt="Refections Cafe Ambience" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white space-y-6">
        <div className="inline-flex items-center gap-2 bg-brand-terracotta/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-2 animate-fade-in-up">
          <Star size={14} fill="currentColor" /> 4.5 Stars on Google (1,005 Reviews)
        </div>
        
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-lg max-w-4xl mx-auto">
          Taste the Warmth of <br/><span className="text-brand-terracotta">Chandigarh</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
          A modern bistro in Sector 35 serving authentic flavors, artisanal coffee, and memories.
        </p>

        {/* Highlights Bar */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-300 font-medium pt-2">
          <span className="flex items-center gap-1"><ShieldCheck size={14} /> Dine-in</span>
          <span className="flex items-center gap-1"><Truck size={14} /> Kerbside Pickup</span>
          <span className="flex items-center gap-1"><ShieldCheck size={14} /> No-contact Delivery</span>
          <span className="flex items-center gap-1"><Heart size={14} className="text-pink-500" /> LGBTQ+ Friendly</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Link to="/reservations" className="bg-brand-terracotta hover:bg-orange-700 text-white text-lg px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-xl">
            Reserve a Table
          </Link>
          <Link to="/order" className="bg-white hover:bg-gray-100 text-gray-900 text-lg px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-xl">
            Order for Pickup
          </Link>
        </div>

        {/* Admin Button */}
        <div className="pt-4 relative z-20">
          <Link to="/admin" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm border border-white/20 px-4 py-2 rounded-full hover:bg-white/10 cursor-pointer">
            <Lock size={12} /> Admin Dashboard
          </Link>
        </div>

        {/* Quick Hours Widget */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center">
          <div className="bg-black/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Open today until 11:00 PM</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- About Section ---
export const AboutPreview: React.FC = () => {
  return (
    <div className="py-20 bg-brand-cream" id="about">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img src={IMAGES.about} alt="Refections Cafe Interior" className="w-full h-auto" />
            </div>
            <div className="absolute -bottom-6 -left-6 z-0 w-full h-full border-4 border-brand-terracotta/20 rounded-2xl"></div>
          </div>
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-brand-terracotta font-bold uppercase tracking-widest text-sm">Our Story</h2>
            <h3 className="font-serif text-4xl font-bold text-gray-900">A Cozy Corner in Sector 35</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              Refections Cafe isn't just about food; it's about the feeling. Located in the heart of Sector 35, we've built a sanctuary for food lovers, remote workers, and friends catching up.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We take pride in our <strong>inclusive atmosphere</strong> (proudly LGBTQ+ friendly) and our commitment to quality. From our famous mix sauce pasta to our artisanal coffees, every item is crafted with love.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-brand-terracotta font-bold hover:gap-3 transition-all">
              Meet the Team <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Reviews Section ---
export const Reviews: React.FC = ({ reviews = REVIEWS }: { reviews?: any[] }) => {
  const displayReviews = reviews || REVIEWS;
  return (
    <div className="py-20 bg-brand-teal bg-opacity-5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
           <h2 className="text-brand-terracotta font-bold uppercase tracking-widest text-sm mb-2">Community Love</h2>
           <h3 className="font-serif text-3xl font-bold text-gray-900">What Our Guests Say</h3>
           <div className="flex items-center justify-center gap-1 mt-4 text-amber-500">
             {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="currentColor" />)}
             <span className="text-gray-600 ml-2 font-medium">(4.5/5 from 1,005 Reviews)</span>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayReviews.map((review: any) => (
            <div key={review.id} className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-brand-terracotta flex flex-col relative">
              <Quote className="absolute top-6 right-6 text-gray-200" size={48} />
              <p className="text-gray-600 italic mb-6 relative z-10">"{review.text}"</p>
              <div className="mt-auto flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500">
                  {review.author[0]}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">{review.author}</h4>
                  <p className="text-xs text-gray-500">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Contact Section ---
export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    preferredTime: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Simulate API call
      console.log('Contact form submitted:', formData);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '', preferredTime: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => {
        const newErrs = { ...prev };
        delete newErrs[name];
        return newErrs;
      });
    }
  };

  return (
    <div className="bg-white py-16" id="contact">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          
          {/* Info Side */}
          <div className="space-y-8">
             <div>
               <h3 className="font-serif text-3xl font-bold mb-6">Visit Us</h3>
               <p className="text-gray-600 mb-8 leading-relaxed">
                 Located on the First Floor, beside 24 Seven in the bustling Sector 35 market. 
                 We'd love to hear from you. Drop by for a coffee or send us a message!
               </p>
             </div>

             <div className="space-y-6">
               <div className="flex items-start gap-4">
                 <div className="w-12 h-12 bg-brand-cream rounded-full flex items-center justify-center text-brand-terracotta shrink-0">
                   <MapPin size={24} />
                 </div>
                 <div>
                   <h4 className="font-bold text-gray-900">Address</h4>
                   <p className="text-gray-600">{BUSINESS_INFO.address}</p>
                   <p className="text-sm text-brand-terracotta mt-1 font-mono">{BUSINESS_INFO.plusCode}</p>
                 </div>
               </div>

               <div className="flex items-start gap-4">
                 <div className="w-12 h-12 bg-brand-cream rounded-full flex items-center justify-center text-brand-terracotta shrink-0">
                   <Clock size={24} />
                 </div>
                 <div>
                   <h4 className="font-bold text-gray-900">Opening Hours</h4>
                   <p className="text-gray-600">Daily: 10:00 AM — 11:00 PM</p>
                 </div>
               </div>

               <div className="flex items-start gap-4">
                 <div className="w-12 h-12 bg-brand-cream rounded-full flex items-center justify-center text-brand-terracotta shrink-0">
                   <Truck size={24} />
                 </div>
                 <div>
                   <h4 className="font-bold text-gray-900">Services</h4>
                   <p className="text-gray-600">Dine-in, Kerbside Pickup, No-contact Delivery</p>
                 </div>
               </div>
             </div>
          </div>

          {/* Contact Form Side */}
          <div className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100">
             <h3 className="font-serif text-2xl font-bold mb-6 text-gray-900">Send us a Message</h3>
             
             {isSubmitted ? (
               <div className="h-full flex flex-col items-center justify-center text-center py-10 animate-fade-in">
                 <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                   <Check size={32} />
                 </div>
                 <h4 className="font-bold text-xl text-gray-900">Message Sent!</h4>
                 <p className="text-gray-600 mt-2">Thanks for reaching out. We'll get back to you shortly.</p>
                 <button 
                   onClick={() => setIsSubmitted(false)}
                   className="mt-6 text-brand-terracotta font-bold text-sm hover:underline"
                 >
                   Send another message
                 </button>
               </div>
             ) : (
               <form onSubmit={handleSubmit} className="space-y-4">
                 <div>
                   <label className="block text-sm font-bold text-gray-700 mb-1">Name <span className="text-red-500">*</span></label>
                   <input 
                     type="text" 
                     name="name" 
                     value={formData.name}
                     onChange={handleChange}
                     className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.name ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:ring-brand-terracotta'}`}
                     placeholder="Your Name"
                   />
                   {errors.name && (
                     <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.name}</p>
                   )}
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-bold text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
                     <input 
                       type="email" 
                       name="email" 
                       value={formData.email}
                       onChange={handleChange}
                       className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:ring-brand-terracotta'}`}
                       placeholder="john@example.com"
                     />
                     {errors.email && (
                       <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.email}</p>
                     )}
                   </div>
                   <div>
                     <label className="block text-sm font-bold text-gray-700 mb-1">Phone</label>
                     <input 
                       type="tel" 
                       name="phone" 
                       value={formData.phone}
                       onChange={handleChange}
                       className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                       placeholder="Optional"
                     />
                   </div>
                 </div>

                 <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Preferred Time</label>
                    <select 
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                    >
                      <option value="">Anytime</option>
                      <option value="Morning">Morning (10AM - 12PM)</option>
                      <option value="Afternoon">Afternoon (12PM - 4PM)</option>
                      <option value="Evening">Evening (4PM - 8PM)</option>
                    </select>
                 </div>

                 <div>
                   <label className="block text-sm font-bold text-gray-700 mb-1">Message <span className="text-red-500">*</span></label>
                   <textarea 
                     name="message" 
                     value={formData.message}
                     onChange={handleChange}
                     rows={4}
                     className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.message ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:ring-brand-terracotta'}`}
                     placeholder="How can we help you?"
                   ></textarea>
                   {errors.message && (
                     <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.message}</p>
                   )}
                 </div>

                 <button 
                   type="submit" 
                   className="w-full bg-brand-dark text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 shadow-md"
                 >
                   <Send size={18} /> Send Message
                 </button>
               </form>
             )}
          </div>
        </div>

        {/* Map Embed */}
        <div className="h-[400px] bg-gray-200 rounded-2xl overflow-hidden shadow-inner relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.287796333917!2d76.76292531513063!3d30.73331498163659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed0b0b0b0b0b%3A0x0!2zMzDCsDQ0JzAwLjAiTiA3NsKwNDUnNDYuNiJF!5e0!3m2!1sen!2sin!4v1625638473829!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{border:0}} 
            allowFullScreen={true} 
            loading="lazy"
            title="Refections Cafe Map"
            className="grayscale hover:grayscale-0 transition-all duration-500"
          ></iframe>
          <div className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-lg shadow-md text-xs font-bold">
            Beside 24 Seven
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Gallery Preview ---
export const Gallery: React.FC = () => {
  const images = [IMAGES.food1, IMAGES.food2, IMAGES.ambience1, IMAGES.food3, IMAGES.ambience2, IMAGES.food4];
  
  return (
    <div className="bg-brand-cream py-16">
       <div className="container mx-auto px-4">
         <div className="flex justify-between items-end mb-8">
           <div>
             <h2 className="text-brand-terracotta font-bold uppercase tracking-widest text-sm mb-2">Gallery</h2>
             <h3 className="font-serif text-3xl font-bold text-gray-900">Life at Refections</h3>
           </div>
           <Link to="/gallery" className="hidden md:flex items-center gap-2 text-gray-600 hover:text-brand-terracotta transition-colors">
             View All Photos <ArrowRight size={16} />
           </Link>
         </div>
         
         <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
           {images.map((src, idx) => (
             <div key={idx} className={`relative overflow-hidden rounded-lg group ${idx === 2 ? 'row-span-2' : 'h-64'}`}>
               <img 
                 src={src} 
                 alt="Gallery" 
                 className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                 <span className="text-white font-bold border-2 border-white px-4 py-2 rounded-full">View</span>
               </div>
             </div>
           ))}
         </div>
         
         <div className="mt-8 text-center md:hidden">
            <Link to="/gallery" className="bg-white border border-gray-300 px-6 py-3 rounded-lg text-sm font-bold shadow-sm">
              View All 600+ Photos
            </Link>
         </div>
       </div>
    </div>
  );
}