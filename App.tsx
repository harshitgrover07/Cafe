import React, { useEffect, useState } from 'react';
import { Header, Footer, useLocation } from './components/Layout';
import { Hero, AboutPreview, Reviews, Contact, Gallery } from './components/Sections';
import Menu from './components/Menu';
import Reservation from './components/Reservation';
import Admin from './components/Admin';
import { BUSINESS_INFO, MENU_ITEMS } from './constants';
import { Reservation as ReservationType, Notification } from './types';

// --- Mock Initial Data ---
const MOCK_RESERVATIONS: ReservationType[] = [
  { id: '1', name: 'Rahul Sharma', phone: '9876543210', date: '2023-10-25', time: '19:30', guests: 4, status: 'pending', requests: 'Corner table please', createdAt: '2023-10-24T10:00:00' },
  { id: '2', name: 'Priya Singh', phone: '9876543211', date: '2023-10-25', time: '20:00', guests: 2, status: 'confirmed', requests: 'Anniversary', createdAt: '2023-10-23T15:30:00' },
  { id: '3', name: 'Amit Patel', phone: '9876543212', date: '2023-10-26', time: '13:00', guests: 6, status: 'cancelled', createdAt: '2023-10-24T09:15:00' },
  { id: '4', name: 'Neha Gupta', phone: '9876543213', date: '2023-10-25', time: '21:00', guests: 3, status: 'pending', createdAt: '2023-10-25T11:20:00' },
];

// --- SEO Schema Component ---
const SchemaInject = () => {
  useEffect(() => {
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "name": BUSINESS_INFO.name,
      "image": [
        "https://picsum.photos/seed/cafehero1/1920/1080",
        "https://picsum.photos/seed/cafeinterior/800/600"
      ],
      "@id": "https://refectionscafe.in",
      "url": "https://refectionscafe.in",
      "telephone": BUSINESS_INFO.phone,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "First Floor, SCO No. 473 - 474, Sector 35-C",
        "addressLocality": "Chandigarh",
        "postalCode": "160022",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": BUSINESS_INFO.coords.lat,
        "longitude": BUSINESS_INFO.coords.lng
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
        ],
        "opens": "10:00",
        "closes": "23:00"
      },
      "menu": "https://refectionscafe.in/#/menu",
      "servesCuisine": "Cafe, Continental, Asian, Italian",
      "priceRange": "₹₹",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.5",
        "reviewCount": "1005"
      },
      "potentialAction": {
        "@type": "ReserveAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://refectionscafe.in/#/reservations",
          "inLanguage": "en-US",
          "actionPlatform": [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/IOSPlatform",
            "http://schema.org/AndroidPlatform"
          ]
        },
        "result": {
          "@type": "FoodEstablishmentReservation",
          "name": "Reserve a table"
        }
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return null;
};

// --- Page Components ---

const HomePage = () => (
  <>
    <Hero />
    <Menu />
    <AboutPreview />
    <Reviews />
    <Gallery />
    <Contact />
  </>
);

const MenuPage = () => (
  <div className="pt-20">
    <div className="bg-brand-dark text-white py-12 text-center">
      <h1 className="font-serif text-4xl font-bold">Our Menu</h1>
    </div>
    <Menu />
  </div>
);

const ReservationPage = ({ onReservationSubmit }: { onReservationSubmit: (data: any) => void }) => (
  <div className="pt-20">
    <Reservation onReservationSubmit={onReservationSubmit} />
  </div>
);

const AboutPage = () => (
  <div className="pt-20">
    <div className="bg-brand-cream py-16">
       <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="font-serif text-4xl font-bold text-gray-900 mb-6">Our Story</h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Established in the vibrant heart of Chandigarh's Sector 35, Refections Cafe was born from a simple desire: to create a space that feels like a second home. 
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mt-12">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="font-bold text-brand-terracotta text-xl mb-4">The Mission</h3>
              <p className="text-gray-600">To serve high-quality, authentic food with warmth. We believe in "No-Contact Delivery" safety without compromising on the personal touch of our dine-in experience.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="font-bold text-brand-terracotta text-xl mb-4">Inclusivity</h3>
              <p className="text-gray-600">We are proudly LGBTQ+ friendly. Our cafe is a safe, welcoming space for everyone to enjoy good food and great conversation.</p>
            </div>
          </div>
       </div>
    </div>
    <Reviews />
  </div>
);

const ContactPage = () => (
  <div className="pt-20">
    <Contact />
  </div>
);

// --- Scroll To Top Hook ---
const ScrollToTop = ({ pathname }: { pathname: string }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const LayoutWrapper = ({ children, pathname }: { children: React.ReactNode, pathname: string }) => {
  const isAdmin = pathname.startsWith('/admin') || pathname === '/login';

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
      {/* Sticky Mobile Call Button */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] flex gap-4">
         <a href={`tel:${BUSINESS_INFO.phone}`} className="flex-1 bg-white border border-brand-terracotta text-brand-terracotta font-bold py-3 rounded-lg flex items-center justify-center gap-2">
           Call Us
         </a>
         <a href="#/reservations" className="flex-1 bg-brand-terracotta text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2">
           Book Table
         </a>
      </div>
    </>
  );
};

const CurrentRouteContent = ({ 
  pathname,
  reservations, 
  notifications, 
  onReservationSubmit, 
  onUpdateReservation,
  onMarkNotificationRead 
}: {
  pathname: string,
  reservations: ReservationType[],
  notifications: Notification[],
  onReservationSubmit: (data: any) => void,
  onUpdateReservation: (id: string, status: 'confirmed' | 'cancelled') => void,
  onMarkNotificationRead: (id: string) => void
}) => {
  
  if (pathname === '/' || pathname === '') return <HomePage />;
  if (pathname === '/menu') return <MenuPage />;
  if (pathname === '/reservations') return <ReservationPage onReservationSubmit={onReservationSubmit} />;
  if (pathname === '/about') return <AboutPage />;
  if (pathname === '/contact') return <ContactPage />;
  if (pathname === '/gallery') return <div className="pt-20"><Gallery /></div>;
  if (pathname === '/order') return <div className="pt-32 text-center h-[50vh]"><h2 className="text-2xl font-bold">Online Ordering Widget Placeholder</h2><p>Redirecting to Zomato/Swiggy...</p></div>;
  
  if (pathname === '/admin' || pathname.startsWith('/admin/') || pathname === '/login') {
    return <Admin 
      reservations={reservations} 
      notifications={notifications} 
      onUpdateReservation={onUpdateReservation}
      onMarkNotificationRead={onMarkNotificationRead}
    />;
  }

  return <HomePage />;
};

const App: React.FC = () => {
  const { pathname } = useLocation(); // Single source of truth for routing
  const [reservations, setReservations] = useState<ReservationType[]>(MOCK_RESERVATIONS);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Function to handle new booking
  const handleNewReservation = (data: any) => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newReservation: ReservationType = {
      id: newId,
      status: 'pending',
      createdAt: new Date().toISOString(),
      ...data
    };
    
    setReservations(prev => [newReservation, ...prev]);
    
    // Add Notification
    const newNotification: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      message: `New table request from ${data.name} for ${data.guests} people.`,
      type: 'info',
      timestamp: new Date(),
      read: false,
      relatedId: newId
    };
    
    setNotifications(prev => [newNotification, ...prev]);
  };

  const handleUpdateReservation = (id: string, status: 'confirmed' | 'cancelled') => {
    setReservations(prev => {
      const updated = prev.map(r => r.id === id ? { ...r, status } : r);
      return updated;
    });

    if (status === 'confirmed') {
      const res = reservations.find(r => r.id === id);
      if (res) {
        // --- Simulate Sending Logic ---
        const message = `Hi ${res.name}, your reservation at Refections Cafe for ${res.date} at ${res.time} (${res.guests} guests) is confirmed! See you soon.`;
        
        console.log(`%c[SMS SENT to ${res.phone}]`, 'color: #22c55e; font-weight: bold; font-size: 14px;', message);
        
        // Add "System" notification to admin panel history
        const systemNotif: Notification = {
          id: Math.random().toString(36).substr(2, 9),
          message: `System: Confirmation sent to ${res.name} (${res.phone})`,
          type: 'success',
          timestamp: new Date(),
          read: true, // Auto-read since it's an action response
          relatedId: id
        };
        setNotifications(prev => [systemNotif, ...prev]);
      }
    }
  };

  const handleMarkNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <div>
      <ScrollToTop pathname={pathname} />
      <SchemaInject />
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
        <LayoutWrapper pathname={pathname}>
          <CurrentRouteContent 
            pathname={pathname}
            reservations={reservations}
            notifications={notifications}
            onReservationSubmit={handleNewReservation}
            onUpdateReservation={handleUpdateReservation}
            onMarkNotificationRead={handleMarkNotificationRead}
          />
        </LayoutWrapper>
      </div>
    </div>
  );
};

export default App;
