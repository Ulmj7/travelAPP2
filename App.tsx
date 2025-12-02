import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, Navigate, useLocation } from 'react-router-dom';
import { Search, Menu, User as UserIcon, LogOut, Phone, Instagram, Facebook, Twitter, Globe, MapPin, Star, Check, ArrowRight, Mail, Clock, ShieldCheck, ChevronRight, Calendar } from 'lucide-react';

import { MOCK_TRIPS, APP_NAME, SUPPORT_PHONE, SUPPORT_EMAIL } from './constants';
import { Trip, User, Booking, SearchFilters } from './types';
import { TripCard } from './components/TripCard';
import { Button } from './components/Button';
import { Modal } from './components/Modal';
import { AiAssistant } from './components/AiAssistant';
import { Dashboard } from './pages/Dashboard';

// --- COMPONENTS ---

const Header: React.FC<{ 
  user: User | null; 
  onLoginClick: () => void; 
  onLogout: () => void;
  onSearch: (q: string) => void;
}> = ({ user, onLoginClick, onLogout, onSearch }) => {
  const [query, setQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
    navigate('/search');
  };

  return (
    <header className={`fixed top-0 z-30 w-full transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto flex items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => navigate('/')}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white font-bold shadow-lg shadow-primary-600/20 transition-transform group-hover:scale-105">
            TU
          </div>
          <span className={`text-xl font-bold tracking-tight ${scrolled ? 'text-neutral-900' : 'text-neutral-900 lg:text-white'}`}>Travel United</span>
        </div>

        {/* Search Bar - Desktop */}
        <div className={`hidden md:flex flex-1 max-w-lg mx-10 transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
           <form onSubmit={handleSearchSubmit} className="w-full relative">
             <input
               type="text"
               placeholder="Where to next?"
               className="w-full rounded-full border border-neutral-200 bg-neutral-50 py-2.5 pl-5 pr-12 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all shadow-sm"
               value={query}
               onChange={(e) => setQuery(e.target.value)}
             />
             <button type="submit" className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-white p-1.5 text-primary-600 hover:text-primary-700 shadow-sm border border-neutral-100">
               <Search className="h-4 w-4" />
             </button>
           </form>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className={`hidden sm:flex items-center text-sm font-medium hover:opacity-80 transition-opacity ${scrolled ? 'text-neutral-600' : 'text-neutral-900 lg:text-white'}`}>
            <Globe className="mr-1.5 h-4 w-4" /> EN
          </button>
          
          {user ? (
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')} className={!scrolled ? "lg:text-white lg:hover:bg-white/10" : ""}>
                <UserIcon className="mr-2 h-4 w-4" /> Account
              </Button>
            </div>
          ) : (
            <Button 
               variant={scrolled ? "primary" : "white"} 
               size="sm" 
               onClick={onLoginClick}
               className="shadow-md"
            >
              Sign In
            </Button>
          )}
          
          <button className={`md:hidden p-2 ${scrolled ? 'text-neutral-900' : 'text-white'}`}>
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-neutral-900 text-white pt-16 pb-8 border-t border-neutral-800">
    <div className="container mx-auto px-6">
      <div className="grid gap-12 md:grid-cols-4 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white font-bold">TU</div>
            <span className="text-xl font-bold tracking-tight">Travel United</span>
          </div>
          <p className="text-neutral-400 text-sm leading-relaxed mb-6">
            We believe in sustainable, immersive travel that connects you with the heart of every destination.
          </p>
          <div className="flex gap-4">
            <Instagram className="h-5 w-5 text-neutral-400 hover:text-primary-400 cursor-pointer transition-colors" />
            <Facebook className="h-5 w-5 text-neutral-400 hover:text-primary-400 cursor-pointer transition-colors" />
            <Twitter className="h-5 w-5 text-neutral-400 hover:text-primary-400 cursor-pointer transition-colors" />
          </div>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-6">Company</h4>
          <ul className="space-y-3 text-sm text-neutral-400">
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Blog</li>
            <li className="hover:text-white cursor-pointer">Press</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-6">Support</h4>
          <ul className="space-y-3 text-sm text-neutral-400">
            <li className="hover:text-white cursor-pointer">Help Center</li>
            <li className="hover:text-white cursor-pointer">Terms of Service</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">Cancellation Policy</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-6">Get in Touch</h4>
          <ul className="space-y-4 text-sm text-neutral-400">
            <li className="flex items-start gap-3">
               <Phone className="h-5 w-5 text-primary-500 mt-0.5" /> 
               <span>{SUPPORT_PHONE}<br/><span className="text-xs opacity-70">Mon-Fri 9am-6pm</span></span>
            </li>
            <li className="flex items-center gap-3">
               <Mail className="h-5 w-5 text-primary-500" /> 
               {SUPPORT_EMAIL}
            </li>
            <li className="flex items-start gap-3">
               <MapPin className="h-5 w-5 text-primary-500 mt-0.5" /> 
               <span>123 Adventure Ave,<br/>Ulaanbaatar, Mongolia</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
        <p>© 2024 {APP_NAME}. All rights reserved.</p>
        <div className="flex gap-6">
           <span>Privacy</span>
           <span>Terms</span>
           <span>Sitemap</span>
        </div>
      </div>
    </div>
  </footer>
);

// --- PAGES ---

const HomePage: React.FC<{ onTripClick: (id: string) => void }> = ({ onTripClick }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const handleSearch = (e: React.FormEvent) => {
     e.preventDefault();
     navigate(`/search?q=${search}`);
  }

  return (
    <div className="flex flex-col pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=2021&q=80" 
            alt="Hero" 
            className="h-full w-full object-cover scale-105 animate-[pulse_10s_ease-in-out_infinite]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </div>
        
        <div className="relative z-10 px-6 max-w-4xl mx-auto animate-fade-in">
          <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md text-sm font-semibold mb-6 border border-white/30">
             Explore the World with Us
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight leading-tight drop-shadow-sm">
            Discover Your Next <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-white">Great Adventure</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 text-neutral-200 font-medium max-w-2xl mx-auto leading-relaxed">
            Curated journeys for the modern explorer. From the peaks of the Alps to the beaches of Bali.
          </p>
          
          {/* Main Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto bg-white p-2 rounded-full shadow-2xl flex flex-col md:flex-row gap-2">
             <div className="flex-1 flex items-center px-4 md:border-r border-neutral-100">
                <MapPin className="text-neutral-400 h-5 w-5 mr-3" />
                <input 
                  type="text" 
                  placeholder="Where do you want to go?" 
                  className="w-full py-3 text-neutral-900 placeholder:text-neutral-500 focus:outline-none text-base"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
             </div>
             <div className="hidden md:flex flex-1 items-center px-4">
                <Clock className="text-neutral-400 h-5 w-5 mr-3" />
                <input type="text" placeholder="When?" className="w-full py-3 text-neutral-900 placeholder:text-neutral-500 focus:outline-none text-base" />
             </div>
             <Button size="lg" className="rounded-full px-8 shadow-lg bg-secondary-500 hover:bg-secondary-600">
                Search
             </Button>
          </form>
          
          <div className="mt-12 flex items-center justify-center gap-8 text-sm font-medium text-neutral-300">
             <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary-400" /> Secure Booking</span>
             <span className="flex items-center gap-2"><Star className="h-4 w-4 text-primary-400" /> Best Price Guarantee</span>
             <span className="flex items-center gap-2"><UserIcon className="h-4 w-4 text-primary-400" /> 24/7 Support</span>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
             <h2 className="text-3xl font-bold text-neutral-900 mb-2">Popular Destinations</h2>
             <p className="text-neutral-500">Hand-picked adventures loved by travelers.</p>
          </div>
          <Button variant="ghost" onClick={() => navigate('/search')} className="group">
             View All <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
        
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {MOCK_TRIPS.map(trip => (
            <TripCard key={trip.id} trip={trip} onClick={onTripClick} />
          ))}
        </div>
      </section>

      {/* Categories Banner */}
      <section className="bg-primary-900 py-24 relative overflow-hidden">
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
         <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="text-3xl font-bold text-white mb-12">Browse by Travel Style</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               {['Adventure', 'Cultural', 'Relaxation', 'Luxury'].map((cat, idx) => (
                  <div key={cat} onClick={() => navigate('/search')} className="cursor-pointer bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-1 group">
                     <div className="h-12 w-12 rounded-full bg-primary-500/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-500 text-primary-300 group-hover:text-white transition-colors">
                        <Star className="h-6 w-6" />
                     </div>
                     <h3 className="font-semibold text-lg text-white mb-2">{cat}</h3>
                     <p className="text-sm text-neutral-400">Discover {cat.toLowerCase()} trips</p>
                  </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

const SearchPage: React.FC<{ 
  filters: SearchFilters; 
  onTripClick: (id: string) => void 
}> = ({ filters, onTripClick }) => {
  const [localQuery, setLocalQuery] = useState(filters.query);
  
  // Use location query param if available
  const location = useLocation();
  useEffect(() => {
     const params = new URLSearchParams(location.search);
     const q = params.get('q');
     if(q) setLocalQuery(q);
  }, [location]);

  const filteredTrips = MOCK_TRIPS.filter(t => 
    t.title.toLowerCase().includes(localQuery.toLowerCase()) || 
    t.location.toLowerCase().includes(localQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-neutral-50 pt-24 pb-12">
      <div className="container mx-auto px-6">
         {/* Search Header */}
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 mb-8">
            <div className="relative max-w-2xl">
               <input 
                  type="text" 
                  value={localQuery}
                  onChange={(e) => setLocalQuery(e.target.value)}
                  placeholder="Search destinations..."
                  className="w-full pl-12 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:outline-none"
               />
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 h-5 w-5" />
            </div>
         </div>

         <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <div className="hidden lg:block w-64 shrink-0">
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 sticky top-24">
                  <h3 className="font-bold text-lg mb-4">Filters</h3>
                  
                  <div className="mb-6">
                     <h4 className="font-medium text-sm text-neutral-900 mb-3">Price Range</h4>
                     <input type="range" className="w-full h-2 bg-neutral-100 rounded-lg appearance-none cursor-pointer accent-primary-600" />
                     <div className="flex justify-between text-xs text-neutral-500 mt-2">
                        <span>$0</span>
                        <span>$5000+</span>
                     </div>
                  </div>

                  <div className="mb-6">
                     <h4 className="font-medium text-sm text-neutral-900 mb-3">Category</h4>
                     <div className="space-y-2">
                        {['Adventure', 'Relaxation', 'Cultural', 'Luxury'].map(c => (
                           <label key={c} className="flex items-center gap-2 text-sm text-neutral-600 cursor-pointer">
                              <input type="checkbox" className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500" />
                              {c}
                           </label>
                        ))}
                     </div>
                  </div>

                  <Button variant="outline" fullWidth>Reset Filters</Button>
               </div>
            </div>

            {/* Results */}
            <div className="flex-1">
               <div className="flex justify-between items-center mb-6">
                  <h1 className="text-xl font-bold text-neutral-900">
                     {filteredTrips.length} {filteredTrips.length === 1 ? 'Trip' : 'Trips'} Found
                  </h1>
                  <select className="bg-white border border-neutral-200 text-sm rounded-lg px-3 py-2 focus:outline-none">
                     <option>Recommended</option>
                     <option>Price: Low to High</option>
                     <option>Price: High to Low</option>
                  </select>
               </div>

               {filteredTrips.length > 0 ? (
                  <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredTrips.map(trip => (
                     <TripCard key={trip.id} trip={trip} onClick={onTripClick} />
                  ))}
                  </div>
               ) : (
                  <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-neutral-200">
                     <div className="bg-neutral-50 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4">
                        <Search className="h-8 w-8 text-neutral-400" />
                     </div>
                     <h3 className="text-lg font-bold text-neutral-900">No results found</h3>
                     <p className="text-neutral-500">Try adjusting your search or filters.</p>
                  </div>
               )}
            </div>
         </div>
      </div>
    </div>
  );
};

const ContactPage: React.FC = () => {
   const [submitted, setSubmitted] = useState(false);

   const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setSubmitted(true);
   };

   return (
      <div className="min-h-screen bg-neutral-50 pt-24 pb-12">
         <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-12">
               <h1 className="text-4xl font-bold text-neutral-900 mb-4">Contact Our Agency</h1>
               <p className="text-lg text-neutral-600">Have questions about a booking or need a custom itinerary? We're here to help.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
               <div className="md:col-span-1 space-y-6">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100">
                     <h3 className="font-bold text-lg mb-4">Get in Touch</h3>
                     <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                           <div className="bg-primary-50 p-2 rounded-lg text-primary-600">
                              <Phone className="h-5 w-5" />
                           </div>
                           <div>
                              <div className="text-xs text-neutral-500 font-semibold uppercase">Phone</div>
                              <div className="text-neutral-900 font-medium">{SUPPORT_PHONE}</div>
                           </div>
                        </li>
                        <li className="flex items-start gap-3">
                           <div className="bg-primary-50 p-2 rounded-lg text-primary-600">
                              <Mail className="h-5 w-5" />
                           </div>
                           <div>
                              <div className="text-xs text-neutral-500 font-semibold uppercase">Email</div>
                              <div className="text-neutral-900 font-medium">{SUPPORT_EMAIL}</div>
                           </div>
                        </li>
                        <li className="flex items-start gap-3">
                           <div className="bg-primary-50 p-2 rounded-lg text-primary-600">
                              <MapPin className="h-5 w-5" />
                           </div>
                           <div>
                              <div className="text-xs text-neutral-500 font-semibold uppercase">Office</div>
                              <div className="text-neutral-900 font-medium">Ulaanbaatar, Mongolia</div>
                           </div>
                        </li>
                     </ul>
                  </div>
               </div>

               <div className="md:col-span-2">
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100">
                     {submitted ? (
                        <div className="text-center py-12">
                           <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                              <Check className="h-8 w-8" />
                           </div>
                           <h3 className="text-2xl font-bold text-neutral-900 mb-2">Message Sent!</h3>
                           <p className="text-neutral-600">We'll get back to you within 24 hours.</p>
                           <Button className="mt-6" onClick={() => setSubmitted(false)} variant="outline">Send Another</Button>
                        </div>
                     ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                           <div className="grid md:grid-cols-2 gap-6">
                              <div>
                                 <label className="block text-sm font-medium text-neutral-700 mb-2">First Name</label>
                                 <input required type="text" className="w-full border border-neutral-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:outline-none" />
                              </div>
                              <div>
                                 <label className="block text-sm font-medium text-neutral-700 mb-2">Last Name</label>
                                 <input required type="text" className="w-full border border-neutral-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:outline-none" />
                              </div>
                           </div>
                           <div>
                              <label className="block text-sm font-medium text-neutral-700 mb-2">Email Address</label>
                              <input required type="email" className="w-full border border-neutral-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:outline-none" />
                           </div>
                           <div>
                              <label className="block text-sm font-medium text-neutral-700 mb-2">Booking ID (Optional)</label>
                              <input type="text" className="w-full border border-neutral-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:outline-none" placeholder="#12345678" />
                           </div>
                           <div>
                              <label className="block text-sm font-medium text-neutral-700 mb-2">Message</label>
                              <textarea required rows={5} className="w-full border border-neutral-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:outline-none" placeholder="How can we help you?"></textarea>
                           </div>
                           <Button type="submit" size="lg" className="w-full">Send Message</Button>
                        </form>
                     )}
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

const TripDetailsPage: React.FC<{ 
  user: User | null;
  onBookClick: (trip: Trip) => void; 
}> = ({ user, onBookClick }) => {
  const { pathname } = useLocation();
  const tripId = pathname.split('/').pop();
  const trip = MOCK_TRIPS.find(t => t.id === tripId);
  const navigate = useNavigate();

  if (!trip) return <div>Trip not found</div>;

  return (
    <div className="bg-neutral-50 min-h-screen pb-20">
      {/* Hero Header */}
      <div className="relative h-[60vh] min-h-[500px]">
        <img src={trip.image} alt={trip.title} className="w-full h-full object-cover fixed top-0 left-0 z-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/40 to-transparent z-0" />
        
        <div className="absolute bottom-0 left-0 w-full z-10 pb-12 pt-24 bg-gradient-to-t from-neutral-900 to-transparent">
           <div className="container mx-auto px-6">
              <div className="inline-flex items-center rounded-full bg-secondary-500/90 backdrop-blur-md px-4 py-1.5 text-xs font-bold text-white mb-4 shadow-lg uppercase tracking-wider">
                {trip.category}
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">{trip.title}</h1>
              <div className="flex flex-wrap gap-6 text-white/90 font-medium">
                 <div className="flex items-center gap-2"><MapPin className="h-5 w-5 text-secondary-500" /> {trip.location}</div>
                 <div className="flex items-center gap-2"><Clock className="h-5 w-5 text-secondary-500" /> {trip.duration}</div>
                 <div className="flex items-center gap-2"><Star className="h-5 w-5 text-secondary-500 fill-secondary-500" /> {trip.rating} ({trip.reviews} reviews)</div>
              </div>
           </div>
        </div>
        
        {/* Back Button */}
        <button onClick={() => navigate(-1)} className="absolute top-24 left-6 z-20 bg-white/10 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/20 transition-all">
           <ArrowRight className="h-6 w-6 rotate-180" />
        </button>
      </div>

      <div className="relative z-10 container mx-auto px-6 -mt-10">
         <div className="grid lg:grid-cols-3 gap-10">
            {/* Left Content */}
            <div className="lg:col-span-2 space-y-8">
               <div className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100">
                  <h2 className="text-2xl font-bold mb-6 text-neutral-900">Experience the Journey</h2>
                  <p className="text-neutral-600 leading-relaxed text-lg">{trip.description}</p>
               </div>
               
               <div className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100">
                  <h2 className="text-2xl font-bold mb-6 text-neutral-900">Trip Highlights</h2>
                  <ul className="grid sm:grid-cols-2 gap-4">
                     {trip.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-3 p-4 bg-primary-50/50 rounded-xl">
                           <div className="mt-1 h-5 w-5 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center shrink-0">
                              <Check className="h-3 w-3" />
                           </div>
                           <span className="text-neutral-700 font-medium">{h}</span>
                        </li>
                     ))}
                  </ul>
               </div>

               <div className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100">
                  <div className="flex justify-between items-center mb-6">
                     <h2 className="text-2xl font-bold text-neutral-900">Gallery</h2>
                     <Button variant="ghost" size="sm">View All</Button>
                  </div>
                  <div className="grid grid-cols-2 gap-4 h-64">
                     <div className="rounded-xl overflow-hidden h-full">
                        <img src={`https://picsum.photos/seed/${trip.id}1/400/300`} className="h-full w-full object-cover hover:scale-105 transition-transform" />
                     </div>
                     <div className="grid grid-rows-2 gap-4 h-full">
                        <div className="rounded-xl overflow-hidden h-full">
                           <img src={`https://picsum.photos/seed/${trip.id}2/400/300`} className="h-full w-full object-cover hover:scale-105 transition-transform" />
                        </div>
                        <div className="rounded-xl overflow-hidden h-full">
                           <img src={`https://picsum.photos/seed/${trip.id}3/400/300`} className="h-full w-full object-cover hover:scale-105 transition-transform" />
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Right Sticky Sidebar */}
            <div className="lg:col-span-1">
               <div className="sticky top-28 bg-white p-6 rounded-3xl shadow-xl border border-neutral-100 ring-1 ring-black/5">
                  <div className="flex justify-between items-end mb-8 border-b border-neutral-100 pb-6">
                     <div>
                        <div className="text-sm text-neutral-500 mb-1">Starting from</div>
                        <div className="flex items-baseline gap-1">
                           <span className="text-3xl font-bold text-primary-600">${trip.price}</span>
                           <span className="text-neutral-400">/ person</span>
                        </div>
                     </div>
                     <div className="flex flex-col items-end">
                        <div className="flex items-center gap-1 text-sm font-bold text-neutral-900 mb-1">
                           <Star className="w-4 h-4 text-secondary-500 fill-secondary-500" />
                           {trip.rating}
                        </div>
                        <span className="text-xs text-neutral-400 underline decoration-dotted">View reviews</span>
                     </div>
                  </div>

                  <form className="space-y-5 mb-8">
                     <div>
                        <label className="block text-xs font-bold text-neutral-900 uppercase tracking-wide mb-2">Select Date</label>
                        <div className="relative">
                           <select className="w-full appearance-none bg-neutral-50 rounded-xl border border-neutral-200 p-3 pr-10 font-medium focus:ring-2 focus:ring-primary-500 focus:border-primary-500 focus:outline-none transition-shadow">
                              {trip.availableDates.map(d => <option key={d}>{d}</option>)}
                           </select>
                           <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-neutral-500">
                              <Calendar className="h-4 w-4" />
                           </div>
                        </div>
                     </div>
                     <div>
                        <label className="block text-xs font-bold text-neutral-900 uppercase tracking-wide mb-2">Guests</label>
                        <div className="relative">
                           <select className="w-full appearance-none bg-neutral-50 rounded-xl border border-neutral-200 p-3 pr-10 font-medium focus:ring-2 focus:ring-primary-500 focus:border-primary-500 focus:outline-none transition-shadow">
                              {[1, 2, 3, 4, 5].map(n => <option key={n}>{n} Guest{n > 1 ? 's' : ''}</option>)}
                           </select>
                           <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-neutral-500">
                              <UserIcon className="h-4 w-4" />
                           </div>
                        </div>
                     </div>
                  </form>

                  <Button variant="secondary" className="w-full py-4 text-lg shadow-lg shadow-secondary-500/20" onClick={() => onBookClick(trip)}>
                     Book This Adventure
                  </Button>
                  
                  <div className="mt-6 space-y-3">
                     <button type="button" onClick={() => navigate('/contact')} className="w-full text-center text-sm font-medium text-primary-600 hover:text-primary-700">
                        Contact Agency for Details
                     </button>
                     <p className="text-center text-xs text-neutral-400">Free cancellation up to 48 hours before trip.</p>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

const CheckoutPage: React.FC<{ 
  trip: Trip | null; 
  onConfirm: () => void 
}> = ({ trip, onConfirm }) => {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  if (!trip) return <Navigate to="/" />;

  const handlePay = () => {
     setIsLoading(true);
     setTimeout(() => {
        setIsLoading(false);
        onConfirm();
     }, 1500);
  };

  return (
    <div className="min-h-screen bg-neutral-50 pt-24 pb-12">
      <div className="container mx-auto px-6 max-w-4xl">
         {/* Step Indicator */}
         <div className="mb-10">
            <h1 className="text-3xl font-bold text-neutral-900 mb-6">Confirm Your Booking</h1>
            <div className="flex items-center w-full max-w-lg">
               <div className={`flex flex-col items-center relative z-10 ${step >= 1 ? 'text-primary-600' : 'text-neutral-400'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-colors ${step >= 1 ? 'bg-primary-600 border-primary-600 text-white' : 'bg-white border-neutral-300'}`}>1</div>
                  <span className="text-xs font-semibold mt-2 uppercase">Details</span>
               </div>
               <div className={`flex-1 h-0.5 mx-4 transition-colors ${step >= 2 ? 'bg-primary-600' : 'bg-neutral-200'}`}></div>
               <div className={`flex flex-col items-center relative z-10 ${step >= 2 ? 'text-primary-600' : 'text-neutral-400'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-colors ${step >= 2 ? 'bg-primary-600 border-primary-600 text-white' : 'bg-white border-neutral-300'}`}>2</div>
                  <span className="text-xs font-semibold mt-2 uppercase">Payment</span>
               </div>
               <div className={`flex-1 h-0.5 mx-4 transition-colors ${step >= 3 ? 'bg-primary-600' : 'bg-neutral-200'}`}></div>
               <div className={`flex flex-col items-center relative z-10 ${step >= 3 ? 'text-primary-600' : 'text-neutral-400'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-colors ${step >= 3 ? 'bg-primary-600 border-primary-600 text-white' : 'bg-white border-neutral-300'}`}>3</div>
                  <span className="text-xs font-semibold mt-2 uppercase">Done</span>
               </div>
            </div>
         </div>

         <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
               {step === 1 ? (
                  <div className="bg-white p-8 rounded-2xl border border-neutral-100 shadow-sm animate-slide-up">
                     <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <UserIcon className="h-5 w-5 text-primary-500" /> Traveler Information
                     </h2>
                     <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                           <div>
                              <label className="block text-sm font-semibold text-neutral-700 mb-2">First Name</label>
                              <input type="text" className="w-full border border-neutral-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:outline-none transition-shadow" defaultValue="John" />
                           </div>
                           <div>
                              <label className="block text-sm font-semibold text-neutral-700 mb-2">Last Name</label>
                              <input type="text" className="w-full border border-neutral-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:outline-none transition-shadow" defaultValue="Doe" />
                           </div>
                        </div>
                        <div>
                           <label className="block text-sm font-semibold text-neutral-700 mb-2">Email Address</label>
                           <input type="email" className="w-full border border-neutral-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:outline-none transition-shadow" defaultValue="john@example.com" />
                        </div>
                        <div>
                           <label className="block text-sm font-semibold text-neutral-700 mb-2">Passport Number</label>
                           <input type="text" className="w-full border border-neutral-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:outline-none transition-shadow" placeholder="A12345678" />
                        </div>
                        <div className="pt-4 flex justify-end">
                           <Button onClick={() => setStep(2)} size="lg">Continue to Payment <ArrowRight className="ml-2 h-4 w-4" /></Button>
                        </div>
                     </div>
                  </div>
               ) : (
                  <div className="bg-white p-8 rounded-2xl border border-neutral-100 shadow-sm animate-slide-up">
                     <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <ShieldCheck className="h-5 w-5 text-primary-500" /> Payment Method
                     </h2>
                     <div className="space-y-4 mb-8">
                        {['Credit Card', 'PayPal', 'Bank Transfer'].map((m) => (
                           <label key={m} className="flex items-center gap-4 p-4 border border-neutral-200 rounded-xl cursor-pointer hover:border-primary-500 hover:bg-primary-50/50 transition-all">
                              <input type="radio" name="payment" className="h-5 w-5 text-primary-600 focus:ring-primary-500" defaultChecked={m === 'Credit Card'} />
                              <span className="font-semibold text-neutral-900">{m}</span>
                              {m === 'Credit Card' && <div className="ml-auto flex gap-2">
                                 <div className="h-6 w-8 bg-neutral-200 rounded"></div>
                                 <div className="h-6 w-8 bg-neutral-200 rounded"></div>
                              </div>}
                           </label>
                        ))}
                     </div>
                     
                     <div className="space-y-6 border-t border-neutral-100 pt-6">
                        <div>
                           <label className="block text-sm font-semibold text-neutral-700 mb-2">Card Number</label>
                           <input type="text" placeholder="0000 0000 0000 0000" className="w-full border border-neutral-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:outline-none transition-shadow" />
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                           <div>
                              <label className="block text-sm font-semibold text-neutral-700 mb-2">Expiry Date</label>
                              <input type="text" placeholder="MM/YY" className="w-full border border-neutral-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:outline-none transition-shadow" />
                           </div>
                           <div>
                              <label className="block text-sm font-semibold text-neutral-700 mb-2">CVC</label>
                              <input type="text" placeholder="123" className="w-full border border-neutral-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:outline-none transition-shadow" />
                           </div>
                        </div>
                     </div>

                     <div className="mt-8 flex justify-between items-center">
                        <button onClick={() => setStep(1)} className="text-neutral-500 hover:text-neutral-800 font-medium text-sm">Back to Details</button>
                        <Button variant="secondary" onClick={handlePay} isLoading={isLoading} size="lg" className="px-8 shadow-lg shadow-secondary-500/20">
                           Pay ${trip.price + 50}
                        </Button>
                     </div>
                  </div>
               )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1 h-fit">
               <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm sticky top-24">
                  <h3 className="font-bold text-lg text-neutral-900 mb-6">Order Summary</h3>
                  <div className="flex gap-4 mb-6">
                     <img src={trip.image} className="w-20 h-20 rounded-xl object-cover shadow-sm" alt="Thumb" />
                     <div>
                        <div className="font-bold text-neutral-900 line-clamp-2 leading-tight">{trip.title}</div>
                        <div className="text-xs font-medium text-neutral-500 mt-1 uppercase tracking-wide">1 Traveler</div>
                        <div className="text-xs text-primary-600 mt-1 font-semibold">{trip.duration}</div>
                     </div>
                  </div>
                  <div className="space-y-3 mb-6 border-b border-neutral-100 pb-6">
                     <div className="flex justify-between text-sm text-neutral-600">
                        <span>Trip Cost</span>
                        <span className="font-medium text-neutral-900">${trip.price}</span>
                     </div>
                     <div className="flex justify-between text-sm text-neutral-600">
                        <span>Taxes & Fees</span>
                        <span className="font-medium text-neutral-900">$50</span>
                     </div>
                  </div>
                  <div className="flex justify-between items-center">
                     <span className="font-bold text-neutral-900">Total</span>
                     <span className="text-2xl font-bold text-primary-600">${trip.price + 50}</span>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

const SuccessPage: React.FC = () => {
   const navigate = useNavigate();
   return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-neutral-50">
         <div className="bg-white p-10 rounded-3xl shadow-xl max-w-lg w-full text-center border border-neutral-100 animate-slide-up">
            <div className="h-24 w-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
               <Check className="h-12 w-12" />
            </div>
            <h1 className="text-3xl font-bold text-neutral-900 mb-3">Booking Confirmed!</h1>
            <p className="text-neutral-600 mb-10 leading-relaxed">
               Your adventure awaits. We've sent a confirmation email with all the details.
            </p>
            <div className="flex flex-col gap-3">
               <Button onClick={() => navigate('/dashboard')} fullWidth size="lg">View My Booking</Button>
               <div className="flex gap-3">
                  <Button variant="outline" onClick={() => navigate('/')} fullWidth>Back Home</Button>
                  <Button variant="white" onClick={() => navigate('/contact')} fullWidth className="text-primary-600 border-primary-100 hover:border-primary-200 hover:bg-primary-50">Contact Agency</Button>
               </div>
            </div>
         </div>
      </div>
   )
}

// --- MAIN APP COMPONENT ---

const AppContent: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({ query: '' });
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  // Scroll to top on route change
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Mock Login
  const handleLogin = () => {
    setIsLoginModalOpen(false);
    // Simulate fetching user
    setUser({
      id: 'u1',
      name: 'Sarah Anderson',
      email: 'sarah.anderson@example.com',
      bookings: [] 
    });
  };

  const handleBookClick = (trip: Trip) => {
    if (!user) {
      setIsLoginModalOpen(true);
      return;
    }
    setSelectedTrip(trip);
    navigate('/checkout');
  };

  const handleBookingConfirmed = () => {
     if(user && selectedTrip) {
        const newBooking: Booking = {
           id: Math.random().toString(36).substr(2, 9),
           tripId: selectedTrip.id,
           tripTitle: selectedTrip.title,
           date: selectedTrip.availableDates[0],
           travelers: 1,
           totalPrice: selectedTrip.price + 50,
           status: 'confirmed',
           travelerDetails: {
              fullName: user.name,
              nationality: 'United Kingdom',
              passportNumber: 'GB12345678',
              phone: '+44 7700 900000',
              email: user.email
           }
        };
        setUser({...user, bookings: [newBooking, ...user.bookings]});
     }
     navigate('/confirmation');
  };

  return (
    <div className="flex min-h-screen flex-col font-sans text-neutral-900 bg-neutral-50 selection:bg-primary-100 selection:text-primary-900">
      {/* Hide Header on specialized pages if desired, but keeping consistent for now */}
      <Header 
        user={user} 
        onLoginClick={() => setIsLoginModalOpen(true)}
        onLogout={() => { setUser(null); navigate('/'); }}
        onSearch={(q) => setFilters({ ...filters, query: q })}
      />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onTripClick={(id) => navigate(`/trip/${id}`)} />} />
          <Route path="/search" element={<SearchPage filters={filters} onTripClick={(id) => navigate(`/trip/${id}`)} />} />
          <Route path="/trip/:id" element={<TripDetailsPage user={user} onBookClick={handleBookClick} />} />
          <Route path="/checkout" element={user ? <CheckoutPage trip={selectedTrip} onConfirm={handleBookingConfirmed} /> : <Navigate to="/" />} />
          <Route path="/confirmation" element={<SuccessPage />} />
          <Route path="/dashboard" element={user ? <Dashboard user={user} onLogout={() => setUser(null)} onNavigateHome={() => navigate('/')} /> : <Navigate to="/" />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      <Footer />
      
      <AiAssistant />

      <Modal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        title="Welcome Back"
      >
        <div className="space-y-5 py-2">
          <div>
            <label className="block text-sm font-semibold text-neutral-700 mb-1.5">Email Address</label>
            <input type="email" className="block w-full rounded-xl border border-neutral-300 px-4 py-3 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-shadow" placeholder="name@example.com" defaultValue="sarah.anderson@example.com" />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1.5">
               <label className="block text-sm font-semibold text-neutral-700">Password</label>
               <a href="#" className="text-xs text-primary-600 hover:text-primary-700 font-medium">Forgot?</a>
            </div>
            <input type="password" className="block w-full rounded-xl border border-neutral-300 px-4 py-3 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-shadow" placeholder="••••••••" defaultValue="password" />
          </div>
          <Button fullWidth size="lg" onClick={handleLogin}>Log In</Button>
          
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-neutral-200"></div></div>
            <div className="relative flex justify-center text-sm"><span className="bg-white px-2 text-neutral-500">Or continue with</span></div>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
             <button className="flex items-center justify-center px-4 py-2 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors">
                <span className="font-medium text-sm">Google</span>
             </button>
             <button className="flex items-center justify-center px-4 py-2 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors">
                <span className="font-medium text-sm">Apple</span>
             </button>
          </div>

          <div className="text-center text-sm text-neutral-500 mt-4">
            Don't have an account? <span className="font-semibold text-primary-600 cursor-pointer hover:underline">Sign up</span>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}