import React from 'react';
import { Star, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Trip } from '../types';

interface TripCardProps {
  trip: Trip;
  onClick: (tripId: string) => void;
}

export const TripCard: React.FC<TripCardProps> = ({ trip, onClick }) => {
  return (
    <div 
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border border-neutral-100 cursor-pointer h-full"
      onClick={() => onClick(trip.id)}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={trip.image} 
          alt={trip.title} 
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60" />
        <div className="absolute top-4 right-4">
          <span className="inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-neutral-900 backdrop-blur-md shadow-sm">
            {trip.category}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 text-white">
           <div className="flex items-center gap-1 text-sm font-medium mb-1">
             <MapPin className="h-3.5 w-3.5" />
             {trip.location}
           </div>
        </div>
      </div>
      
      <div className="flex flex-1 flex-col p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-neutral-900 line-clamp-2 leading-tight group-hover:text-primary-600 transition-colors">
            {trip.title}
          </h3>
        </div>
        
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-neutral-100">
          <div className="flex flex-col">
            <span className="text-xs text-neutral-500">From</span>
            <div className="flex items-baseline gap-1">
               <span className="text-lg font-bold text-primary-600">${trip.price}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="flex items-center gap-1 text-sm text-neutral-600">
                <Clock className="h-4 w-4 text-neutral-400" />
                {trip.duration}
             </div>
             <div className="flex items-center gap-1 text-sm font-medium">
               <Star className="h-4 w-4 fill-secondary-500 text-secondary-500" />
               {trip.rating}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};