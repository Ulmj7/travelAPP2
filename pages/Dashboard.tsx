import React from 'react';
import { User, Booking } from '../types';
import { Button } from '../components/Button';
import { Calendar, MapPin, Download, User as UserIcon, LogOut, Settings, Heart, CreditCard } from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
  onNavigateHome: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, onNavigateHome }) => {
  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">Dashboard</h1>
            <p className="text-neutral-500 mt-1">Manage your trips and account settings</p>
          </div>
          <div className="flex gap-3">
              <Button variant="outline" onClick={onNavigateHome}>Find a Trip</Button>
              <Button variant="ghost" onClick={onLogout} className="text-red-600 hover:bg-red-50 hover:text-red-700">
                  <LogOut className="mr-2 h-4 w-4" /> Sign Out
              </Button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-neutral-100">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-primary-50 text-primary-600 ring-4 ring-primary-50">
                  <UserIcon className="h-10 w-10" />
                </div>
                <h2 className="text-xl font-bold text-neutral-900">{user.name}</h2>
                <p className="text-sm text-neutral-500">{user.email}</p>
              </div>
            </div>
            
            <div className="rounded-2xl bg-white shadow-sm border border-neutral-100 overflow-hidden">
              <nav className="flex flex-col p-2">
                <button className="flex items-center rounded-xl bg-primary-50 px-4 py-3 text-sm font-semibold text-primary-700">
                  <Calendar className="mr-3 h-4 w-4" />
                  My Bookings
                </button>
                <button className="flex items-center rounded-xl px-4 py-3 text-sm font-medium text-neutral-600 hover:bg-neutral-50 transition-colors">
                  <Heart className="mr-3 h-4 w-4" />
                  Wishlist
                </button>
                <button className="flex items-center rounded-xl px-4 py-3 text-sm font-medium text-neutral-600 hover:bg-neutral-50 transition-colors">
                  <CreditCard className="mr-3 h-4 w-4" />
                  Payment Methods
                </button>
                <button className="flex items-center rounded-xl px-4 py-3 text-sm font-medium text-neutral-600 hover:bg-neutral-50 transition-colors">
                  <Settings className="mr-3 h-4 w-4" />
                  Settings
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9">
            <div className="rounded-2xl bg-white p-8 shadow-sm border border-neutral-100 h-full">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-neutral-900">Recent Bookings</h3>
                {user.bookings.length > 0 && <span className="text-sm text-neutral-500">{user.bookings.length} trips</span>}
              </div>
              
              {user.bookings.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center bg-neutral-50 rounded-2xl border border-dashed border-neutral-200">
                  <div className="mb-4 rounded-full bg-white p-4 shadow-sm">
                    <Calendar className="h-8 w-8 text-neutral-400" />
                  </div>
                  <h4 className="text-lg font-bold text-neutral-900">No bookings yet</h4>
                  <p className="mt-1 text-neutral-500 max-w-xs mx-auto">You haven't booked any trips yet. Your next adventure is just a click away.</p>
                  <Button className="mt-6" onClick={onNavigateHome}>Explore Destinations</Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {user.bookings.map((booking: Booking) => (
                    <div key={booking.id} className="group flex flex-col md:flex-row gap-6 rounded-2xl border border-neutral-100 bg-neutral-50/50 p-6 transition-all hover:bg-white hover:border-primary-100 hover:shadow-md">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                           <div className="flex items-center gap-3">
                             <h4 className="text-lg font-bold text-neutral-900">{booking.tripTitle}</h4>
                           </div>
                           <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${
                            booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                            booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {booking.status}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                           <div className="flex flex-col">
                              <span className="text-xs text-neutral-400 uppercase font-semibold">Date</span>
                              <div className="flex items-center text-sm font-medium text-neutral-700 mt-1">
                                <Calendar className="mr-1.5 h-3.5 w-3.5 text-primary-500" />
                                {booking.date}
                              </div>
                           </div>
                           <div className="flex flex-col">
                              <span className="text-xs text-neutral-400 uppercase font-semibold">Travelers</span>
                              <div className="flex items-center text-sm font-medium text-neutral-700 mt-1">
                                <UserIcon className="mr-1.5 h-3.5 w-3.5 text-primary-500" />
                                {booking.travelers} Person(s)
                              </div>
                           </div>
                           <div className="flex flex-col">
                              <span className="text-xs text-neutral-400 uppercase font-semibold">Total</span>
                              <div className="flex items-center text-sm font-medium text-neutral-700 mt-1">
                                ${booking.totalPrice}
                              </div>
                           </div>
                           <div className="flex flex-col">
                              <span className="text-xs text-neutral-400 uppercase font-semibold">Booking ID</span>
                              <div className="text-sm font-medium text-neutral-700 mt-1">
                                #{booking.id.substring(0, 8)}
                              </div>
                           </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center md:flex-col justify-center gap-2 md:border-l md:border-neutral-200 md:pl-6">
                          <Button variant="outline" size="sm" className="flex-1 w-full bg-white">
                              <Download className="mr-2 h-4 w-4" /> Invoice
                          </Button>
                          <Button variant="ghost" size="sm" className="flex-1 w-full text-neutral-500">
                              View Details
                          </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};