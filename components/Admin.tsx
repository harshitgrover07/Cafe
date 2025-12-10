import React, { useState, useEffect } from 'react';
import { 
  Users, Calendar, Coffee, Settings, LogOut, Plus, Trash2, Edit2, 
  Check, X, Search, DollarSign, TrendingUp, Bell, MessageSquare, Loader, Send
} from 'lucide-react';
import { MENU_ITEMS, BUSINESS_INFO } from '../constants';
import { MenuItem, DietaryType, Reservation, Notification } from '../types';

interface AdminProps {
  reservations: Reservation[];
  notifications: Notification[];
  onUpdateReservation: (id: string, status: 'confirmed' | 'cancelled') => void;
  onMarkNotificationRead: (id: string) => void;
}

// --- Toast Component ---
const Toast = ({ message, onClose }: { message: string, onClose: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-6 right-6 bg-gray-800 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 animate-fade-in-up z-50">
      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-black">
        <Check size={14} strokeWidth={3} />
      </div>
      <p className="font-medium">{message}</p>
    </div>
  );
};

export default function Admin({ 
  reservations = [], 
  notifications = [], 
  onUpdateReservation,
  onMarkNotificationRead
}: AdminProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'menu' | 'reservations' | 'settings'>('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const unreadNotifications = notifications.filter(n => !n.read);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  // --- Login Screen ---
  if (!isAuthenticated) {
    return <LoginScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Toast Notification */}
      {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}

      {/* Sidebar */}
      <aside className="w-64 bg-brand-dark text-white flex flex-col shadow-xl z-20">
        <div className="p-6 border-b border-gray-700 flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-terracotta rounded-lg flex items-center justify-center font-bold font-serif">R</div>
          <div>
            <h2 className="font-bold text-lg leading-tight">Refections</h2>
            <span className="text-xs text-gray-400">Admin Panel</span>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <SidebarItem icon={<TrendingUp size={20} />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <SidebarItem icon={<Coffee size={20} />} label="Menu Items" active={activeTab === 'menu'} onClick={() => setActiveTab('menu')} />
          <SidebarItem icon={<Calendar size={20} />} label="Reservations" active={activeTab === 'reservations'} onClick={() => setActiveTab('reservations')} />
          <SidebarItem icon={<Settings size={20} />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
        </nav>

        <div className="p-4 border-t border-gray-700">
          <button 
            onClick={() => setIsAuthenticated(false)}
            className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors w-full px-4 py-2"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm p-4 flex justify-between items-center sticky top-0 z-10">
          <h1 className="text-xl font-bold text-gray-800 capitalize">{activeTab}</h1>
          <div className="flex items-center gap-4">
            
            {/* Notification Bell */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-gray-500 hover:text-brand-terracotta transition-colors rounded-full hover:bg-gray-100 focus:outline-none"
              >
                <Bell size={20} />
                {unreadNotifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                )}
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-fade-in-up">
                  <div className="p-3 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                    <h4 className="text-sm font-bold text-gray-700">Notifications</h4>
                    {unreadNotifications.length > 0 && (
                      <span className="text-xs bg-brand-terracotta text-white px-2 py-0.5 rounded-full">{unreadNotifications.length} New</span>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-gray-400 text-sm">No notifications yet</div>
                    ) : (
                      notifications.map(n => (
                        <div 
                          key={n.id} 
                          onClick={() => {
                            onMarkNotificationRead(n.id);
                            if (n.relatedId) setActiveTab('reservations');
                          }}
                          className={`p-4 border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors ${!n.read ? 'bg-blue-50/50' : ''}`}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${!n.read ? 'bg-blue-500' : 'bg-transparent'}`}></div>
                            <div>
                              <p className={`text-sm ${!n.read ? 'font-bold text-gray-900' : 'text-gray-600'}`}>{n.message}</p>
                              <p className="text-xs text-gray-400 mt-1">{new Date(n.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-brand-dark font-bold">A</div>
          </div>
        </header>

        <div className="p-8">
          {activeTab === 'dashboard' && <DashboardView reservations={reservations} menuCount={MENU_ITEMS.length} notificationCount={unreadNotifications.length} notifications={notifications} />}
          {activeTab === 'menu' && <MenuView />}
          {activeTab === 'reservations' && (
            <ReservationsView 
              reservations={reservations} 
              onUpdateStatus={onUpdateReservation} 
              onShowToast={showToast}
            />
          )}
          {activeTab === 'settings' && <SettingsView />}
        </div>
      </main>
    </div>
  );
}

// --- Sub-Components ---

const LoginScreen = ({ onLogin }: { onLogin: () => void }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin' || password === 'admin123') {
      onLogin();
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-brand-terracotta rounded-full flex items-center justify-center text-white text-3xl font-serif font-bold mx-auto mb-4">R</div>
          <h2 className="text-2xl font-bold text-gray-900">Admin Login</h2>
          <p className="text-gray-500">Enter your credentials to access the dashboard</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
              placeholder="••••••••"
            />
            {error && <p className="text-red-500 text-sm mt-1">Incorrect password</p>}
          </div>
          <button type="submit" className="w-full bg-brand-dark text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition-colors">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${active ? 'bg-brand-terracotta text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

// --- Views ---

const DashboardView = ({ reservations, menuCount, notificationCount, notifications }: { reservations: Reservation[], menuCount: number, notificationCount: number, notifications: Notification[] }) => {
  // Calculate today's reservations
  const today = new Date().toISOString().split('T')[0];
  const todaysReservations = reservations.filter(r => r.date === today).length;
  const pendingCount = reservations.filter(r => r.status === 'pending').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Reservations Today" value={todaysReservations.toString()} icon={<Users className="text-blue-500" />} />
        <StatCard title="Active Menu Items" value={menuCount.toString()} icon={<Coffee className="text-brand-terracotta" />} />
        <StatCard title="Pending Requests" value={pendingCount.toString()} icon={<Bell className="text-amber-500" />} />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-bold text-lg mb-4 text-gray-800">Recent Activity</h3>
        <div className="space-y-4">
          {notifications.slice(0, 5).map(n => (
             <ActivityItem key={n.id} text={n.message} time={new Date(n.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} />
          ))}
          {notifications.length === 0 && <p className="text-gray-400 text-sm">No recent activity.</p>}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon }: { title: string, value: string, icon: React.ReactNode }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
    <div>
      <p className="text-gray-500 text-sm font-medium">{title}</p>
      <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
    </div>
    <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center">
      {icon}
    </div>
  </div>
);

const ActivityItem = ({ text, time }: { text: string, time: string }) => (
  <div className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
    <p className="text-gray-700">{text}</p>
    <span className="text-xs text-gray-400">{time}</span>
  </div>
);

const MenuView = () => {
  const [items, setItems] = useState<MenuItem[]>(MENU_ITEMS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      setItems(items.filter(i => i.id !== id));
    }
  };

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    const newItem: MenuItem = {
      id: editingItem ? editingItem.id : Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      category: formData.get('category') as string,
      price: Number(formData.get('price')),
      description: formData.get('description') as string,
      dietary: [], // Simplified for demo
      popular: formData.get('popular') === 'on'
    };

    if (editingItem) {
      setItems(items.map(i => i.id === newItem.id ? newItem : i));
    } else {
      setItems([...items, newItem]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h3 className="font-bold text-lg text-gray-800">Menu Management</h3>
        <button 
          onClick={handleAddNew}
          className="bg-brand-terracotta text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-orange-800 transition-colors"
        >
          <Plus size={16} /> Add Item
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 animate-fade-in-up">
            <h3 className="text-xl font-bold mb-4">{editingItem ? 'Edit Item' : 'Add New Item'}</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700">Name</label>
                <input name="name" defaultValue={editingItem?.name} required className="w-full border border-gray-300 rounded-lg p-2" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700">Price (₹)</label>
                  <input name="price" type="number" defaultValue={editingItem?.price} required className="w-full border border-gray-300 rounded-lg p-2" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700">Category</label>
                  <select name="category" defaultValue={editingItem?.category || 'Starters'} className="w-full border border-gray-300 rounded-lg p-2">
                    <option>Starters</option>
                    <option>Mains</option>
                    <option>Burgers</option>
                    <option>Pasta</option>
                    <option>Asian Curries</option>
                    <option>Beverages</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700">Description</label>
                <textarea name="description" defaultValue={editingItem?.description} className="w-full border border-gray-300 rounded-lg p-2" rows={3}></textarea>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" name="popular" defaultChecked={editingItem?.popular} id="popular" />
                <label htmlFor="popular" className="text-sm font-medium">Mark as Bestseller</label>
              </div>
              <div className="flex gap-4 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-2 border border-gray-300 rounded-lg font-bold text-gray-600">Cancel</button>
                <button type="submit" className="flex-1 py-2 bg-brand-terracotta text-white rounded-lg font-bold">Save Item</button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="p-4 font-bold">Name</th>
              <th className="p-4 font-bold">Category</th>
              <th className="p-4 font-bold">Price</th>
              <th className="p-4 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {items.map(item => (
              <tr key={item.id} className="hover:bg-gray-50/50">
                <td className="p-4 font-medium text-gray-900">
                  {item.name}
                  {item.popular && <span className="ml-2 text-[10px] bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-bold">HOT</span>}
                </td>
                <td className="p-4 text-gray-500">{item.category}</td>
                <td className="p-4 font-bold">₹{item.price}</td>
                <td className="p-4 text-right">
                  <button onClick={() => handleEdit(item)} className="text-blue-600 hover:text-blue-800 mr-3 p-1"><Edit2 size={16} /></button>
                  <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700 p-1"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

interface ReservationsViewProps {
  reservations: Reservation[];
  onUpdateStatus: (id: string, status: 'confirmed' | 'cancelled') => void;
  onShowToast: (msg: string) => void;
}

const ReservationsView = ({ reservations, onUpdateStatus, onShowToast }: ReservationsViewProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [processingId, setProcessingId] = useState<string | null>(null);
  
  // Sort by created date descending
  const sortedReservations = [...reservations].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const filteredReservations = sortedReservations.filter(res => 
    res.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    res.phone.includes(searchTerm)
  );

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'confirmed': return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase">Confirmed</span>;
      case 'cancelled': return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold uppercase">Cancelled</span>;
      default: return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold uppercase">Pending</span>;
    }
  };

  const handleAction = async (id: string, action: 'confirmed' | 'cancelled') => {
    setProcessingId(id);
    
    // Simulate network delay for sending email/SMS
    if (action === 'confirmed') {
      await new Promise(resolve => setTimeout(resolve, 1500));
    } else {
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    onUpdateStatus(id, action);
    setProcessingId(null);

    if (action === 'confirmed') {
      onShowToast(`Confirmation sent to customer!`);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h3 className="font-bold text-lg text-gray-800">Reservation Requests</h3>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search by name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-terracotta" 
          />
          <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="p-4 font-bold">Customer</th>
              <th className="p-4 font-bold">Date & Time</th>
              <th className="p-4 font-bold">Guests</th>
              <th className="p-4 font-bold">Status</th>
              <th className="p-4 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {filteredReservations.map(res => (
              <tr key={res.id} className="hover:bg-gray-50/50">
                <td className="p-4">
                  <p className="font-bold text-gray-900">{res.name}</p>
                  <p className="text-xs text-gray-500">{res.phone}</p>
                  {res.requests && <p className="text-xs text-amber-600 mt-1 italic">"{res.requests}"</p>}
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Calendar size={14} /> {res.date}
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 mt-1">
                    <Coffee size={14} /> {res.time}
                  </div>
                </td>
                <td className="p-4 text-gray-700">{res.guests} ppl</td>
                <td className="p-4">{getStatusBadge(res.status)}</td>
                <td className="p-4 text-right">
                  {processingId === res.id ? (
                     <div className="flex justify-end pr-4 text-brand-terracotta">
                       <Loader size={18} className="animate-spin" />
                     </div>
                  ) : res.status === 'pending' ? (
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleAction(res.id, 'confirmed')} className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors flex items-center gap-1" title="Confirm & Send SMS">
                        <Check size={16} /> <span className="text-xs font-bold">Confirm</span>
                      </button>
                      <button onClick={() => handleAction(res.id, 'cancelled')} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors" title="Cancel">
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <span className="text-gray-400 text-xs italic">No actions</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const SettingsView = () => (
  <div className="max-w-2xl bg-white rounded-xl shadow-sm border border-gray-100 p-8">
    <h3 className="font-bold text-lg text-gray-800 mb-6">Business Configuration</h3>
    <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Cafe Name</label>
          <input defaultValue={BUSINESS_INFO.name} className="w-full border border-gray-300 rounded-lg p-3" />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
          <input defaultValue={BUSINESS_INFO.phone} className="w-full border border-gray-300 rounded-lg p-3" />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Address</label>
        <textarea defaultValue={BUSINESS_INFO.address} className="w-full border border-gray-300 rounded-lg p-3" rows={2}></textarea>
      </div>

      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
        <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><Settings size={16} /> Opening Hours</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Open Time</label>
            <input type="time" defaultValue="10:00" className="w-full border border-gray-300 rounded p-2" />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Close Time</label>
            <input type="time" defaultValue="23:00" className="w-full border border-gray-300 rounded p-2" />
          </div>
        </div>
      </div>

      <button className="bg-brand-dark text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors">
        Save Changes
      </button>
    </form>
  </div>
);
